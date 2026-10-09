import { useState } from 'react'

type ImagePlaceholderProps = {
  src?: string
  alt: string
  className?: string
}

// Shows the image when a src is given, otherwise (or if it fails to load) a placeholder block
function ImagePlaceholder({ src, alt, className = '' }: ImagePlaceholderProps) {
  const [hasError, setHasError] = useState(false)

  if (src && !hasError) {
    return <img src={src} alt={alt} onError={() => setHasError(true)} className={`object-cover ${className}`} />
  }

  return (
    <div role="img" aria-label={alt} className={`flex items-center justify-center bg-primary-light ${className}`}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-10 w-10 text-primary-dark"
      >
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
    </div>
  )
}

export default ImagePlaceholder
