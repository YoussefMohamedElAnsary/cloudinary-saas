'use client'
import React, {useState} from 'react'
import axios from 'axios'
import {useRouter} from 'next/navigation'

function VideoUpload() {
  const [file , setFile] = useState<File | null>(null)
  const [name, setName] = useState<string>('')
  const [description, setDescription] = useState<string>('')
  const [isUploading, setIsUploading] = useState<boolean>(false)
  const router = useRouter()
  const MAX_FILE_SIZE = 70 * 1024 * 1024; // 70MB
  const handleSubmit = async(e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    if(!file) return
    if(file.size > MAX_FILE_SIZE){
      alert('File size exceeds the maximum limit')
      return
    }

    setIsUploading(true)
    const formData = new FormData()
    formData.append('file', file)
    formData.append('title', name)
    formData.append('description', description)
    formData.append('originalSize', file.size.toString())

    try{
      const response = await axios.post('/api/videos-upload', formData)
      if (response.status < 200 || response.status >= 300) {
        throw new Error('Failed to upload image');
      }
    } catch(error){
      console.error('Error uploading video:', error)
      alert('Error uploading video. Please try again.')
    }
    finally{
      setIsUploading(false)
    }
  }
  return (
    <div className="container mx-auto p-4">
          <h1 className="text-2xl font-bold mb-4">Upload Video</h1>
          <form onSubmit={handleSubmit} className="card space-y-4 border border-base-300 bg-base-100 p-5 shadow-xl shadow-black/20 sm:p-8">
            <div>
              <label className="label">
                <span className="label-text">Title</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input input-bordered w-full"
                required
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text">Description</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="textarea textarea-bordered w-full"
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text">Video File</span>
              </label>
              <input
                type="file"
                accept="video/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="file-input file-input-bordered w-full"
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isUploading}
            >
              {isUploading ? "Uploading..." : "Upload Video"}
            </button>
          </form>
        </div>
  )
}

export default VideoUpload
