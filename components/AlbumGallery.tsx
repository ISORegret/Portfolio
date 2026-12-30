'use client'

import Image from 'next/image'
import { useEffect, useMemo, useRef, useState } from 'react'
import { photoRows, type Photo } from '../lib/photoRows'

export type GalleryImage = Photo

type Props = {
  slug: string
  title: string
  images: Photo[]
  downloadAccess: 'none' | 'open' | 'code'
  downloadCode?: string
}

function fileName(src: string): string {
  return src.split('?')[0].split('/').pop() || 'photo.jpg'
}

/** Full-width rows. Tap a photo to enlarge it, then use Back/Next, the arrow keys or a swipe. */
export default function AlbumGallery({ slug, title, images, downloadAccess, downloadCode }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchRef = useRef<{ x: number; y: number } | null>(null)
  const [index, setIndex] = useState<number | null>(null)
  const [unlocked, setUnlocked] = useState(false)
  const [code, setCode] = useState('')
  const [codeError, setCodeError] = useState(false)

  const rows = useMemo(() => {
    let count = 0
    return photoRows(images).map((row) => row.map((photo) => ({ photo, index: count++ })))
  }, [images])

  const storageKey = `iso-gallery-dl:${slug}`
  const needsCode = downloadAccess === 'code' && Boolean(downloadCode?.trim()) && !unlocked
  const canDownload = downloadAccess === 'open' || (downloadAccess === 'code' && unlocked)

  useEffect(() => {
    try {
      if (sessionStorage.getItem(storageKey) === '1') setUnlocked(true)
    } catch {
      /* private browsing */
    }
  }, [storageKey])

  const isOpen = index !== null
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !isOpen) return
    if (!dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const step = (by: number) => setIndex((current) => (current === null ? null : (current + by + images.length) % images.length))

  function unlock(event: React.FormEvent) {
    event.preventDefault()
    if (code.trim() !== downloadCode?.trim()) {
      setCodeError(true)
      return
    }
    try {
      sessionStorage.setItem(storageKey, '1')
    } catch {
      /* private browsing */
    }
    setUnlocked(true)
  }

  function onTouchEnd(event: React.TouchEvent) {
    const start = touchRef.current
    touchRef.current = null
    if (!start) return
    const dx = event.changedTouches[0].clientX - start.x
    const dy = event.changedTouches[0].clientY - start.y
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
  }

  if (!images.length) return <p className="album-empty">The photos for this shoot aren’t up yet.</p>

  const current = index === null ? null : images[index]

  return (
    <>
      {needsCode ? (
        <form className="album-code" onSubmit={unlock}>
          <label>
            Have a download code?
            <input
              type="password"
              autoComplete="off"
              value={code}
              aria-invalid={codeError || undefined}
              onChange={(event) => {
                setCode(event.target.value)
                setCodeError(false)
              }}
            />
          </label>
          <button type="submit" className="btn">
            Unlock downloads
          </button>
          {codeError ? <p role="alert">That code doesn’t match. Check it and try again.</p> : null}
        </form>
      ) : null}

      <div className="rows">
        {rows.map((row) => {
          const total = row.reduce((sum, { photo }) => sum + photo.width / photo.height, 0)
          return (
          <div key={row[0].photo.src} className={`row row-${Math.min(row.length, 3)}`}>
            {row.map(({ photo, index: at }) => (
              <button
                key={`${photo.src}-${at}`}
                type="button"
                aria-label={`Enlarge photo ${at + 1} of ${images.length}`}
                onClick={() => setIndex(at)}
                style={{ flexGrow: photo.width / photo.height, aspectRatio: `${photo.width} / ${photo.height}` }}
              >
                <Image
                  src={photo.src}
                  alt={`${title}, photo ${at + 1} of ${images.length}`}
                  fill
                  sizes={row.length === 1 ? '(max-width: 1600px) 100vw, 1600px' : `(max-width: 760px) 50vw, ${Math.ceil(((photo.width / photo.height) * 100) / total)}vw`}
                />
              </button>
            ))}
          </div>
          )
        })}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox iso-ui"
        aria-label="Enlarged photo"
        onClose={() => setIndex(null)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') step(-1)
          if (event.key === 'ArrowRight') step(1)
        }}
      >
        {current && index !== null ? (
          <>
            <div
              className="lightbox-photo"
              onTouchStart={(event) => {
                touchRef.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }
              }}
              onTouchEnd={onTouchEnd}
            >
              <Image key={current.src} src={current.src} alt={`${title}, photo ${index + 1} of ${images.length}`} fill sizes="100vw" />
            </div>
            <div className="lightbox-bar">
              <span aria-live="polite">
                {index + 1} of {images.length}
              </span>
              <button type="button" className="btn" onClick={() => step(-1)}>
                Back
              </button>
              <button type="button" className="btn" onClick={() => step(1)}>
                Next
              </button>
              {canDownload ? (
                <a className="btn" href={current.src} download={fileName(current.src)}>
                  Download
                </a>
              ) : null}
              <button type="button" className="btn light" onClick={() => dialogRef.current?.close()}>
                Close
              </button>
            </div>
          </>
        ) : null}
      </dialog>
    </>
  )
}
