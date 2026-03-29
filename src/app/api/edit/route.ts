import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import ZAI from 'z-ai-web-dev-sdk'

// POST - Edit existing image
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      parentImageId, 
      editType, 
      editInstructions,
      prompt 
    } = body

    if (!parentImageId || !editType || !editInstructions) {
      return NextResponse.json({ error: 'Parent image ID, edit type, and instructions are required' }, { status: 400 })
    }

    // Get the original image
    const parentImage = await db.generatedImage.findUnique({
      where: { id: parentImageId },
    })

    if (!parentImage) {
      return NextResponse.json({ error: 'Parent image not found' }, { status: 404 })
    }

    // Build edit prompt based on edit type
    const editPrompts: Record<string, string> = {
      background: `Change the background: ${editInstructions}. Keep the main subject exactly the same.`,
      style: `Transform the style: ${editInstructions}. Maintain the composition and subjects.`,
      lighting: `Adjust the lighting: ${editInstructions}. Keep everything else identical.`,
      elements: `Modify elements: ${editInstructions}. Preserve the overall composition.`,
      composition: `Change the composition: ${editInstructions}. Keep the same subjects and style.`,
    }

    const editPrompt = editPrompts[editType] || editInstructions
    const finalPrompt = `${editPrompt}. Original scene: ${parentImage.prompt}`

    // Generate edited image
    const zai = await ZAI.create()
    const response = await zai.images.generations.create({
      prompt: finalPrompt,
      size: parentImage.size as '1024x1024' | '768x1344' | '864x1152' | '1344x768' | '1152x864' | '1440x720' | '720x1440',
    })

    const imageBase64 = response.data[0]?.base64

    if (!imageBase64) {
      return NextResponse.json({ error: 'Failed to edit image' }, { status: 500 })
    }

    // Save edited image
    const savedImage = await db.generatedImage.create({
      data: {
        prompt: prompt || finalPrompt,
        imageData: imageBase64,
        size: parentImage.size,
        style: parentImage.style,
        parentImageId,
        editType,
        characterId: parentImage.characterId,
        brandId: parentImage.brandId,
        projectId: parentImage.projectId,
      },
    })

    return NextResponse.json(savedImage)
  } catch (error) {
    console.error('Error editing image:', error)
    return NextResponse.json({ error: 'Failed to edit image' }, { status: 500 })
  }
}
