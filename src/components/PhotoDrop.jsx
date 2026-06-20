import { useCallback, useEffect, useRef, useState } from 'react'
import { DEFAULT_HERO } from '../data/bundledPhotos'
import { loadHeroPhoto, saveHeroPhoto } from '../utils/storage'

export default function PhotoDrop() {
  const [src, setSrc] = useState(DEFAULT_HERO)
  const [dropping, setDropping] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const fileRef = useRef()

  useEffect(() => {
    const t = setTimeout(() => setDropping(true), 300)
    loadHeroPhoto().then((saved) => {
      if (saved) setSrc(saved)
    })
    return () => clearTimeout(t)
  }, [])

  const handleFile = useCallback(async (file) => {
    if (!file?.type.startsWith('image/')) return
    const url = await saveHeroPhoto(file)
    setSrc(url)
  }, [])

  function onDragOver(e) {
    e.preventDefault()
    e.stopPropagation()
    setDragOver(true)
  }

  function onDragLeave(e) {
    e.preventDefault()
    setDragOver(false)
  }

  function onDrop(e) {
    e.preventDefault()
    e.stopPropagation()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    handleFile(file)
  }

  function pick(e) {
    handleFile(e.target.files[0])
    e.target.value = ''
  }

  return (
    <div
      className={`photo-drop-wrap${dropping ? ' dropping' : ''}${dragOver ? ' drag-over' : ''}`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <div className="photo-outer">
        <div className="spin-ring" />
        <div className="spin-ring-mask" />
        <div className="photo-circle">
          {src ? (
            <img src={src} alt="Princess Meron" />
          ) : (
            <div className="photo-placeholder" onClick={() => fileRef.current?.click()}>
              <span className="ph-icon">👩‍💻</span>
              <span className="ph-text">{dragOver ? 'drop it!' : 'drop or click photo'}</span>
            </div>
          )}
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={pick}
        />
        <button
          type="button"
          className="photo-change"
          aria-label="Change photo"
          onClick={() => fileRef.current?.click()}
        />
        <span className="fbadge fb1">🎓</span>
        <span className="fbadge fb2">🛡️</span>
        <span className="fbadge fb3">💖</span>
      </div>
    </div>
  )
}
