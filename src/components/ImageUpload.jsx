import { useState, useRef } from 'react'

export default function ImageUpload({ currentImage, onImageChange }) {
  const [isDragging, setIsDragging] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState('')
  const [preview, setPreview] = useState(currentImage || '')
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) {
      uploadFile(file)
    }
  }

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      uploadFile(file)
    }
  }

  const uploadFile = async (file) => {
    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      setError('Csak JPG, PNG vagy WebP képek tölthetők fel')
      return
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('A kép mérete maximum 5MB lehet')
      return
    }

    setError('')
    setIsUploading(true)

    // Show local preview immediately
    const localPreview = URL.createObjectURL(file)
    setPreview(localPreview)

    try {
      const formData = new FormData()
      formData.append('image', file)

      const response = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
        },
        body: formData,
      })

      const text = await response.text()
      if (!text) {
        throw new Error('Feltöltés sikertelen')
      }

      const data = JSON.parse(text)

      if (!response.ok) {
        throw new Error(data.error || 'Feltöltés sikertelen')
      }

      setPreview(data.path)
      onImageChange(data.path)
    } catch (err) {
      setError(err.message)
      setPreview(currentImage || '')
    } finally {
      setIsUploading(false)
      URL.revokeObjectURL(localPreview)
    }
  }

  return (
    <div>
      <label className="block font-body text-sm font-medium text-bark-700 mb-2">
        Profilkép
      </label>

      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all ${
          isDragging
            ? 'border-sage-500 bg-sage-50'
            : 'border-cream-300 hover:border-sage-400 hover:bg-cream-50'
        } ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileSelect}
          className="hidden"
        />

        {preview ? (
          <div className="flex items-center gap-4">
            <img
              src={preview}
              alt="Preview"
              className="w-20 h-20 object-cover rounded-xl flex-shrink-0"
            />
            <div className="text-left flex-grow">
              <p className="text-sm font-medium text-bark-700 mb-1">Kép feltöltve</p>
              <p className="text-xs text-bark-500 break-all">{preview}</p>
              <p className="text-xs text-sage-600 mt-2">
                Kattintson vagy húzzon ide egy új képet a cseréhez
              </p>
            </div>
          </div>
        ) : (
          <div className="py-6">
            <svg
              className="w-12 h-12 mx-auto text-bark-300 mb-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <p className="text-sm font-medium text-bark-600 mb-1">
              Húzza ide a képet vagy kattintson a feltöltéshez
            </p>
            <p className="text-xs text-bark-400">JPG, PNG vagy WebP, max 5MB</p>
          </div>
        )}

        {isUploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 rounded-2xl">
            <div className="flex items-center gap-2 text-sage-600">
              <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              <span className="text-sm font-medium">Feltöltés...</span>
            </div>
          </div>
        )}
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}
