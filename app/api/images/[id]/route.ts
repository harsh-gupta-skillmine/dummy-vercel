import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { del } from '@vercel/blob'
import { unlink } from 'fs/promises'
import { join } from 'path'

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id

    // Get image from database
    const image = await prisma.image.findUnique({
      where: { id },
    })

    if (!image) {
      return NextResponse.json(
        { error: 'Image not found' },
        { status: 404 }
      )
    }

    // Delete file from storage
    try {
      if (process.env.BLOB_READ_WRITE_TOKEN) {
        // Delete from Vercel Blob Storage
        await del(image.url, {
          token: process.env.BLOB_READ_WRITE_TOKEN,
        })
      } else {
        // Delete from local file system
        const filePath = join(process.cwd(), 'public', image.path)
        await unlink(filePath)
      }
    } catch (error) {
      console.error('Error deleting file:', error)
      // Continue even if file deletion fails
    }

    // Delete from database
    await prisma.image.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting image:', error)
    return NextResponse.json(
      { error: 'Failed to delete image' },
      { status: 500 }
    )
  }
}

