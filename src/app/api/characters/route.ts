import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET - Fetch all characters
export async function GET() {
  try {
    const characters = await db.character.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: { images: true },
        },
      },
    })
    return NextResponse.json(characters)
  } catch (error) {
    console.error('Error fetching characters:', error)
    return NextResponse.json({ error: 'Failed to fetch characters' }, { status: 500 })
  }
}

// POST - Create new character
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, referenceImage, seed, style } = body

    if (!name || !description) {
      return NextResponse.json({ error: 'Name and description are required' }, { status: 400 })
    }

    const character = await db.character.create({
      data: {
        name,
        description,
        referenceImage: referenceImage || null,
        seed: seed || null,
        style: style || null,
      },
    })

    return NextResponse.json(character)
  } catch (error) {
    console.error('Error creating character:', error)
    return NextResponse.json({ error: 'Failed to create character' }, { status: 500 })
  }
}
