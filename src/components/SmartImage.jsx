import { useState } from 'react'

// Stock photo with an inline illustration fallback (offline, or hosts that block remote images).
export default function SmartImage({ src, fallback, alt, className }) {
  const [failed, setFailed] = useState(false)
  return (
    <img
      className={className}
      src={failed ? fallback : src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
