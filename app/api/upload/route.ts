import { NextRequest, NextResponse } from 'next/server'
import { put } from '@vercel/blob'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Generate unique filename
    const timestamp = Date.now()
    const filename = `${timestamp}-${file.name}`

    let imageUrl: string
    let imagePath: string

    // Use Vercel Blob Storage if token is available (production/Vercel)
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      const blob = await put(filename, file, {
        access: 'public',
        token: process.env.BLOB_READ_WRITE_TOKEN,
      })
      imageUrl = blob.url
      imagePath = blob.pathname
    } else {
      // Fallback to local file system (local development)
      const bytes = await file.arrayBuffer()
      const buffer = Buffer.from(bytes)

      const uploadsDir = join(process.cwd(), 'public', 'uploads')
      try {
        await mkdir(uploadsDir, { recursive: true })
      } catch (error) {
        // Directory might already exist
      }

      const path = join(uploadsDir, filename)
      await writeFile(path, buffer)

      imageUrl = `/uploads/${filename}`
      imagePath = `/uploads/${filename}`
    }

    // Save to database
    const image = await prisma.image.create({
      data: {
        filename,
        originalName: file.name,
        path: imagePath,
        url: imageUrl,
        size: file.size,
        mimeType: file.type,
      },
    })

    return NextResponse.json({ success: true, image }, { status: 201 })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: 'Failed to upload file' },
      { status: 500 }
    )
  }
}

