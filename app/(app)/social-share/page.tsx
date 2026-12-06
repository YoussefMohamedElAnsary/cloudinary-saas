"use client"
import React, { useState, useRef } from 'react'
import { CldImage } from 'next-cloudinary';

const socialFormats = {
  "Instagram Portrait": { width: 1080, height: 1350, aspectRatio: "4:5" },
  "Instagram Square": { width: 1080, height: 1080, aspectRatio: "1:1" },
  "Twitter Post": { width: 1200, height: 675, aspectRatio: "16:9" },
  "Twitter Header": { width: 1500, height: 500, aspectRatio: "3:1" },
  "Facebook Cover": { width: 820, height: 312, aspectRatio: "205:78" }
}

type SocialFormat = keyof typeof socialFormats;

export default function SocialShare() {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<SocialFormat>("Instagram Portrait");
  const [isTransforming, setIsTransforming] = useState(false);
  const imageRef = useRef<HTMLImageElement | null>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const response = await fetch('/api/images-upload', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();

      if (!response.ok) {
        const errorDetails = data.details ?? data.error;
        const errorMessage = typeof errorDetails === 'string'
          ? errorDetails
          : errorDetails == null
            ? 'Failed to upload image'
            : JSON.stringify(errorDetails);
        throw new Error(errorMessage);
      }
      setIsTransforming(true);
      setUploadedImage(data.public_id);
    } catch (error) {
      console.error('Error uploading image:', error);
      alert(error instanceof Error ? error.message : 'Error uploading image. Please try again.');
    }
    finally {
      setIsUploading(false);
    }
  }

  const handleDownload = () => {
    if (!imageRef.current) return;
    fetch(imageRef.current.src)
    .then((response) => response.blob())
    .then((blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${selectedFormat.replace(/\s+/g, '_').toLowerCase()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    });
  }

  return (
    <div className="container mx-auto p-4 max-w-4xl">
          <h1 className="text-3xl font-bold mb-6 text-center">
            Social Media Image Creator
          </h1>

          <div className="card border border-base-300 bg-base-100 shadow-xl shadow-black/20">
            <div className="card-body p-5 sm:p-8">
              <h2 className="card-title mb-4">Upload an Image</h2>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Choose an image file</span>
                </label>
                <input
                  type="file"
                  onChange={handleFileUpload}
                  className="file-input file-input-bordered file-input-primary w-full"
                />
              </div>

              {isUploading && (
                <div className="mt-4">
                  <progress className="progress progress-primary w-full"></progress>
                </div>
              )}

              {uploadedImage && (
                <div className="mt-6">
                  <h2 className="card-title mb-4">Select Social Media Format</h2>
                  <div className="form-control">
                    <select
                      className="select select-bordered w-full"
                      value={selectedFormat}
                      onChange={(e) => {
                        setIsTransforming(true);
                        setSelectedFormat(e.target.value as SocialFormat);
                      }}
                    >
                      {Object.keys(socialFormats).map((format) => (
                        <option key={format} value={format}>
                          {format}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-6 relative">
                    <h3 className="text-lg font-semibold mb-2">Preview:</h3>
                    <div className="flex justify-center">
                      {isTransforming && (
                        <div className="absolute inset-0 flex items-center justify-center bg-base-100 bg-opacity-50 z-10">
                          <span className="loading loading-spinner loading-lg"></span>
                        </div>
                      )}
                      <CldImage
                        config={{ cloud: { cloudName } }}
                        width={socialFormats[selectedFormat].width}
                        height={socialFormats[selectedFormat].height}
                        src={uploadedImage}
                        sizes="100vw"
                        alt="transformed image"
                        crop="fill"
                        aspectRatio={socialFormats[selectedFormat].aspectRatio}
                        gravity='auto'
                        ref={imageRef}
                        onLoad={() => setIsTransforming(false)}
                        />
                    </div>
                  </div>

                  <div className="card-actions justify-end mt-6">
                    <button className="btn btn-primary" onClick={handleDownload}>
                      Download for {selectedFormat}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
  )
}
