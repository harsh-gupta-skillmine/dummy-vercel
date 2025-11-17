import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import Image from 'next/image'

async function getImages() {
  try {
    const images = await prisma.image.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    })
    return images
  } catch (error) {
    console.error('Error fetching images:', error)
    return []
  }
}

export default async function Home() {
  const images = await getImages()

  return (
    <main style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Image Gallery</h1>
        <Link 
          href="/dashboard" 
          style={{ 
            padding: '0.5rem 1rem', 
            backgroundColor: '#0070f3', 
            color: 'white', 
            borderRadius: '0.5rem',
            textDecoration: 'none'
          }}
        >
          Dashboard
        </Link>
      </header>

      {images.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#666' }}>
          <p>No images uploaded yet.</p>
          <Link href="/dashboard" style={{ color: '#0070f3', marginTop: '1rem', display: 'inline-block' }}>
            Upload your first image
          </Link>
        </div>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
          gap: '1.5rem' 
        }}>
          {images.map((image) => (
            <div 
              key={image.id} 
              style={{ 
                border: '1px solid #e0e0e0', 
                borderRadius: '0.5rem', 
                overflow: 'hidden',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}
            >
              <div style={{ position: 'relative', width: '100%', height: '250px' }}>
                <Image
                  src={image.url}
                  alt={image.originalName}
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '1rem' }}>
                <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
                  {image.originalName}
                </p>
                <p style={{ fontSize: '0.8rem', color: '#999', marginTop: '0.25rem' }}>
                  {(image.size / 1024).toFixed(2)} KB
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}

