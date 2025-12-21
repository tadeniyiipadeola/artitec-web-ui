'use client';

import { useState, useRef, ChangeEvent } from 'react';

interface ImageUploadProps {
  /**
   * Current image URL to display
   */
  value?: string | null;

  /**
   * Callback when image is selected
   */
  onChange: (file: File | null) => void;

  /**
   * Callback when image is removed
   */
  onRemove?: () => void;

  /**
   * Accept specific image types
   * @default 'image/*'
   */
  accept?: string;

  /**
   * Maximum file size in MB
   * @default 5
   */
  maxSizeMB?: number;

  /**
   * Custom upload button text
   */
  uploadText?: string;

  /**
   * Custom remove button text
   */
  removeText?: string;

  /**
   * Show image preview
   * @default true
   */
  showPreview?: boolean;

  /**
   * Disable the upload
   */
  disabled?: boolean;

  /**
   * Custom class name
   */
  className?: string;

  /**
   * Error message to display
   */
  error?: string;
}

export default function ImageUpload({
  value,
  onChange,
  onRemove,
  accept = 'image/*',
  maxSizeMB = 5,
  uploadText = 'Upload Image',
  removeText = 'Remove',
  showPreview = true,
  disabled = false,
  className = '',
  error,
}: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(value || null);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    handleFile(file);
  };

  const handleFile = (file: File | undefined) => {
    if (!file) return;

    // Validate file size
    if (file.size > maxSizeMB * 1024 * 1024) {
      alert(`File size must be less than ${maxSizeMB}MB`);
      return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Pass file to parent
    onChange(file);
  };

  const handleRemove = () => {
    setPreview(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
    if (onRemove) {
      onRemove();
    } else {
      onChange(null);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (disabled) return;

    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  };

  const handleClick = () => {
    if (!disabled) {
      inputRef.current?.click();
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Upload Area */}
      {!preview ? (
        <div
          onClick={handleClick}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`
            relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer
            transition-all duration-200
            ${dragActive ? 'border-gold-mid bg-gold-light/10 scale-[1.02]' : 'border-gray-300 hover:border-gold-mid/50'}
            ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}
            ${error ? 'border-red-300' : ''}
          `}
        >
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            onChange={handleFileChange}
            disabled={disabled}
            className="hidden"
          />

          <div className="flex flex-col items-center gap-3">
            {/* Upload Icon */}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-mid to-gold-deep flex items-center justify-center shadow-lg">
              <svg
                className="w-7 h-7 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            </div>

            {/* Upload Text */}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-1">
                {dragActive ? 'Drop image here' : uploadText}
              </p>
              <p className="text-xs text-gray-500">
                or drag and drop • Max {maxSizeMB}MB
              </p>
            </div>

            {/* Supported Formats */}
            <p className="text-[10px] text-gray-400 uppercase tracking-wide">
              JPG, PNG, SVG, WEBP
            </p>
          </div>
        </div>
      ) : (
        /* Preview Area */
        showPreview && (
          <div className="relative rounded-2xl overflow-hidden border-2 border-gray-200 bg-gray-50">
            <img
              src={preview}
              alt="Preview"
              className="w-full h-auto max-h-96 object-contain"
            />

            {/* Remove Button Overlay */}
            <div className="absolute top-3 right-3 flex gap-2">
              <button
                type="button"
                onClick={handleClick}
                disabled={disabled}
                className="px-3 py-1.5 bg-white/95 backdrop-blur-sm text-gray-700 rounded-lg text-xs font-semibold shadow-lg hover:bg-white hover:shadow-xl transition-all border border-gray-200"
              >
                Change
              </button>
              <button
                type="button"
                onClick={handleRemove}
                disabled={disabled}
                className="px-3 py-1.5 bg-red-500/95 backdrop-blur-sm text-white rounded-lg text-xs font-semibold shadow-lg hover:bg-red-600 hover:shadow-xl transition-all"
              >
                {removeText}
              </button>
            </div>

            {/* Hidden input for changing image */}
            <input
              ref={inputRef}
              type="file"
              accept={accept}
              onChange={handleFileChange}
              disabled={disabled}
              className="hidden"
            />
          </div>
        )
      )}

      {/* Error Message */}
      {error && (
        <p className="mt-2 text-xs text-red-600 font-medium">{error}</p>
      )}
    </div>
  );
}
