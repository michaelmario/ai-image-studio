import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import ZAI from 'z-ai-web-dev-sdk'

// GET - Fetch all images with optional filters
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const characterId = searchParams.get('characterId')
    const brandId = searchParams.get('brandId')
    const projectId = searchParams.get('projectId')
    const isThumbnail = searchParams.get('isThumbnail')
    const isFavorite = searchParams.get('isFavorite')

    const where: Record<string, unknown> = {}
    
    if (characterId) where.characterId = characterId
    if (brandId) where.brandId = brandId
    if (projectId) where.projectId = projectId
    if (isThumbnail === 'true') where.isThumbnail = true
    if (isFavorite === 'true') where.isFavorite = true

    const images = await db.generatedImage.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: 100,
      include: {
        character: true,
        brand: true,
        project: true,
      },
    })
    return NextResponse.json(images)
  } catch (error) {
    console.error('Error fetching images:', error)
    return NextResponse.json({ error: 'Failed to fetch images' }, { status: 500 })
  }
}

// POST - Generate new image
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      prompt, 
      size = '1024x1024', 
      style, 
      quality, 
      seed,
      characterId,
      brandId,
      projectId,
      isThumbnail,
      thumbnailText,
    } = body

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    // Build enhanced prompt with character/brand context
    let enhancedPrompt = prompt

    if (characterId) {
      const character = await db.character.findUnique({ where: { id: characterId } })
      if (character) {
        enhancedPrompt = `${prompt}. Character: ${character.description}. ${character.style || ''}`
      }
    }

    if (brandId) {
      const brand = await db.brand.findUnique({ where: { id: brandId } })
      if (brand) {
        enhancedPrompt = `${enhancedPrompt}. Brand style: ${brand.style || ''}`
      }
    }

    // Generate image using AI
    const zai = await ZAI.create()
    const response = await zai.images.generations.create({
      prompt: enhancedPrompt,
      size: size as '1024x1024' | '768x1344' | '864x1152' | '1344x768' | '1152x864' | '1440x720' | '720x1440',
    })

    const imageBase64 = response.data[0]?.base64

    if (!imageBase64) {
      return NextResponse.json({ error: 'Failed to generate image' }, { status: 500 })
    }

    // Save to database
    const savedImage = await db.generatedImage.create({
      data: {
        prompt,
        imageData: imageBase64,
        size,
        style: style || null,
        quality: quality || null,
        seed: seed || null,
        characterId: characterId || null,
        brandId: brandId || null,
        projectId: projectId || null,
        isThumbnail: isThumbnail || false,
        thumbnailText: thumbnailText || null,
      },
      include: {
        character: true,
        brand: true,
        project: true,
      },
    })

    return NextResponse.json(savedImage)
  } catch (error) {
    console.error('Error generating image:', error)
    return NextResponse.json({ error: 'Failed to generate image' }, { status: 500 })
  }
}
