'use client'

import { useState, useCallback, useEffect } from 'react'
import { useDropzone } from 'react-dropzone'
import Link from 'next/link'
import Image from 'next/image'

interface ImageData {
  id: string
  filename: string
  originalName: string
  url: string
  size: number
  createdAt: string
}

export default function Dashboard() {
  const [images, setImages] = useState<ImageData[]>([])
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)

  const fetchImages = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/images')
      const data = await res.json()
      setImages(data)
    } catch (error) {
      console.error('Error fetching images:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchImages()
  }, [fetchImages])

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    setUploading(true)
    try {
      for (const file of acceptedFiles) {
        const formData = new FormData()
        formData.append('file', file)

        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        })

        if (!res.ok) {
          throw new Error('Upload failed')
        }
      }
      await fetchImages()
    } catch (error) {
      console.error('Error uploading file:', error)
      alert('Error uploading file. Please try again.')
    } finally {
      setUploading(false)
    }
  }, [fetchImages])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp']
    }
  })

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this image?')) {
      return
    }

    try {
      const res = await fetch(`/api/images/${id}`, {
        method: 'DELETE',
      })

      if (!res.ok) {
        throw new Error('Delete failed')
      }

      await fetchImages()
    } catch (error) {
      console.error('Error deleting image:', error)
      alert('Error deleting image. Please try again.')
    }
  }

  return (
    <main style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Dashboard</h1>
        <Link 
          href="/" 
          style={{ 
            padding: '0.5rem 1rem', 
            backgroundColor: '#666', 
            color: 'white', 
            borderRadius: '0.5rem',
            textDecoration: 'none'
          }}
        >
          View Gallery
        </Link>
      </header>

      <div style={{ marginBottom: '2rem' }}>
        <div
          {...getRootProps()}
          style={{
            border: '2px dashed #ccc',
            borderRadius: '0.5rem',
            padding: '3rem',
            textAlign: 'center',
            cursor: 'pointer',
            backgroundColor: isDragActive ? '#f0f0f0' : 'white',
            transition: 'background-color 0.2s',
          }}
        >
          <input {...getInputProps()} />
          {uploading ? (
            <p>Uploading...</p>
          ) : isDragActive ? (
            <p>Drop the images here...</p>
          ) : (
            <div>
              <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                Drag & drop images here, or click to select
              </p>
              <p style={{ fontSize: '0.9rem', color: '#666' }}>
                Supports: PNG, JPG, JPEG, GIF, WEBP
              </p>
            </div>
          )}
        </div>
      </div>

      <div>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Uploaded Images</h2>
        {loading ? (
          <p>Loading images...</p>
        ) : images.length === 0 ? (
          <p style={{ color: '#666', textAlign: 'center', padding: '2rem' }}>
            No images uploaded yet. Upload your first image above.
          </p>
        ) : (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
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
                <div style={{ position: 'relative', width: '100%', height: '200px' }}>
                  <Image
                    src={image.url}
                    alt={image.originalName}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '1rem' }}>
                  <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.5rem', wordBreak: 'break-word' }}>
                    {image.originalName}
                  </p>
                  <p style={{ fontSize: '0.8rem', color: '#999', marginBottom: '0.75rem' }}>
                    {(image.size / 1024).toFixed(2)} KB
                  </p>
                  <button
                    onClick={() => handleDelete(image.id)}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '0.25rem',
                      cursor: 'pointer',
                      fontSize: '0.9rem'
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

