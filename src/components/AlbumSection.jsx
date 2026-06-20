import { useCallback, useEffect, useRef, useState } from 'react'
import { BUNDLED_PHOTOS } from '../data/bundledPhotos'
import {
  addPhotosToAlbum,
  blobToUrl,
  createAlbum,
  deleteAlbum,
  deletePhoto,
  getAlbums,
  getPhotosByAlbum,
} from '../utils/storage'

const BUNDLED_ALBUM_ID = '__bundled__'

function Lightbox({ src, onClose }) {
  if (!src) return null
  return (
    <div className="lightbox" onClick={onClose} role="presentation">
      <img src={src} alt="Memory" onClick={(e) => e.stopPropagation()} />
      <button type="button" className="lightbox-close" onClick={onClose}>
        ✕
      </button>
    </div>
  )
}

export default function AlbumSection() {
  const [albums, setAlbums] = useState([])
  const [activeId, setActiveId] = useState(BUNDLED_ALBUM_ID)
  const [photos, setPhotos] = useState([])
  const [lightbox, setLightbox] = useState(null)
  const [dragOver, setDragOver] = useState(false)
  const [newName, setNewName] = useState('')
  const [showCreate, setShowCreate] = useState(false)
  const fileRef = useRef()

  const refreshAlbums = useCallback(async () => {
    const list = await getAlbums()
    setAlbums(list)
  }, [])

  const refreshPhotos = useCallback(async () => {
    if (activeId === BUNDLED_ALBUM_ID) {
      setPhotos(BUNDLED_PHOTOS.map((p) => ({ ...p, isBundled: true })))
      return
    }
    const list = await getPhotosByAlbum(activeId)
    setPhotos(
      list.map((p) => ({
        id: p.id,
        url: blobToUrl(p.blob),
        name: p.name,
        isBundled: false,
      })),
    )
  }, [activeId])

  useEffect(() => {
    refreshAlbums()
  }, [refreshAlbums])

  useEffect(() => {
    refreshPhotos()
  }, [refreshPhotos])

  async function handleCreate(e) {
    e.preventDefault()
    const name = newName.trim()
    if (!name) return
    const album = await createAlbum(name)
    setNewName('')
    setShowCreate(false)
    await refreshAlbums()
    setActiveId(album.id)
  }

  async function handleUpload(files) {
    if (activeId === BUNDLED_ALBUM_ID) {
      if (albums.length === 0) {
        const album = await createAlbum('My Memories')
        await addPhotosToAlbum(album.id, Array.from(files))
        await refreshAlbums()
        setActiveId(album.id)
      } else {
        await addPhotosToAlbum(albums[0].id, Array.from(files))
        setActiveId(albums[0].id)
      }
      return
    }
    await addPhotosToAlbum(activeId, Array.from(files))
    await refreshPhotos()
  }

  function onDrop(e) {
    e.preventDefault()
    setDragOver(false)
    handleUpload(e.dataTransfer.files)
  }

  async function removePhoto(id) {
    await deletePhoto(id)
    await refreshPhotos()
  }

  async function removeAlbum(id) {
    if (!confirm('Delete this album and all its photos?')) return
    await deleteAlbum(id)
    await refreshAlbums()
    setActiveId(BUNDLED_ALBUM_ID)
  }

  const activeAlbum =
    activeId === BUNDLED_ALBUM_ID ? { name: 'Graduation Day 🎓' } : albums.find((a) => a.id === activeId)

  return (
    <section className="section">
      <div className="sec-label">&gt; PHOTO_ALBUMS.db</div>
      <h2 className="sec-title">
        Our <span className="acc">Memories</span>
      </h2>
      <p className="sec-desc">
        Create albums, drop photos in — they save right here in your browser forever 💾
      </p>

      <div className="album-tabs">
        <button
          type="button"
          className={`album-tab${activeId === BUNDLED_ALBUM_ID ? ' active' : ''}`}
          onClick={() => setActiveId(BUNDLED_ALBUM_ID)}
        >
          🎓 Graduation Day
        </button>
        {albums.map((a) => (
          <button
            key={a.id}
            type="button"
            className={`album-tab${activeId === a.id ? ' active' : ''}`}
            onClick={() => setActiveId(a.id)}
          >
            📁 {a.name}
          </button>
        ))}
        <button type="button" className="album-tab album-tab-new" onClick={() => setShowCreate(true)}>
          + New Album
        </button>
      </div>

      {showCreate && (
        <form className="album-create" onSubmit={handleCreate}>
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Album name — e.g. Us Together 💕"
            autoFocus
          />
          <button type="submit">Create</button>
          <button type="button" className="btn-ghost" onClick={() => setShowCreate(false)}>
            Cancel
          </button>
        </form>
      )}

      <div className="album-header">
        <h3>{activeAlbum?.name}</h3>
        {activeId !== BUNDLED_ALBUM_ID && (
          <button type="button" className="btn-danger" onClick={() => removeAlbum(activeId)}>
            Delete album
          </button>
        )}
      </div>

      <div
        className={`album-drop${dragOver ? ' drag-over' : ''}`}
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        onClick={() => fileRef.current?.click()}
      >
        <span className="album-drop-icon">📸</span>
        <p>
          <strong>Drop photos here</strong> or click to upload
          <br />
          <span>PNG, JPG — add as many as you want</span>
        </p>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          style={{ display: 'none' }}
          onChange={(e) => {
            handleUpload(e.target.files)
            e.target.value = ''
          }}
        />
      </div>

      <div className="album-grid">
        {photos.map((p) => (
          <div key={p.id} className="album-item">
            <img src={p.url} alt={p.name} onClick={() => setLightbox(p.url)} />
            {!p.isBundled && (
              <button
                type="button"
                className="album-item-del"
                onClick={() => removePhoto(p.id)}
                aria-label="Delete photo"
              >
                ✕
              </button>
            )}
          </div>
        ))}
        {photos.length === 0 && (
          <p className="album-empty">No photos yet — drop some beautiful memories above ✨</p>
        )}
      </div>

      {lightbox && <Lightbox src={lightbox} onClose={() => setLightbox(null)} />}
    </section>
  )
}
