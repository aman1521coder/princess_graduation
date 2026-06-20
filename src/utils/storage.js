const DB_NAME = 'meron-graduation'
const DB_VERSION = 1

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION)
    req.onerror = () => reject(req.error)
    req.onsuccess = () => resolve(req.result)
    req.onupgradeneeded = (e) => {
      const db = e.target.result
      if (!db.objectStoreNames.contains('albums')) {
        db.createObjectStore('albums', { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains('photos')) {
        const photos = db.createObjectStore('photos', { keyPath: 'id' })
        photos.createIndex('albumId', 'albumId', { unique: false })
      }
      if (!db.objectStoreNames.contains('wishes')) {
        db.createObjectStore('wishes', { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'key' })
      }
    }
  })
}

function tx(store, mode, db) {
  return db.transaction(store, mode).objectStore(store)
}

export async function getAlbums() {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const req = tx('albums', 'readonly', db).getAll()
    req.onsuccess = () => resolve(req.result.sort((a, b) => b.createdAt - a.createdAt))
    req.onerror = () => reject(req.error)
  })
}

export async function createAlbum(name) {
  const db = await openDB()
  const album = { id: crypto.randomUUID(), name, createdAt: Date.now() }
  return new Promise((resolve, reject) => {
    const req = tx('albums', 'readwrite', db).add(album)
    req.onsuccess = () => resolve(album)
    req.onerror = () => reject(req.error)
  })
}

export async function deleteAlbum(id) {
  const db = await openDB()
  const photos = await getPhotosByAlbum(id)
  return new Promise((resolve, reject) => {
    const t = db.transaction(['albums', 'photos'], 'readwrite')
    t.objectStore('albums').delete(id)
    photos.forEach((p) => t.objectStore('photos').delete(p.id))
    t.oncomplete = () => resolve()
    t.onerror = () => reject(t.error)
  })
}

export async function getPhotosByAlbum(albumId) {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const req = tx('photos', 'readonly', db).index('albumId').getAll(albumId)
    req.onsuccess = () => resolve(req.result.sort((a, b) => a.createdAt - b.createdAt))
    req.onerror = () => reject(req.error)
  })
}

export async function addPhotosToAlbum(albumId, files) {
  const db = await openDB()
  const added = []
  for (const file of files) {
    if (!file.type.startsWith('image/')) continue
    const photo = {
      id: crypto.randomUUID(),
      albumId,
      name: file.name,
      mimeType: file.type,
      blob: file,
      createdAt: Date.now(),
    }
    await new Promise((resolve, reject) => {
      const req = tx('photos', 'readwrite', db).add(photo)
      req.onsuccess = () => resolve()
      req.onerror = () => reject(req.error)
    })
    added.push(photo)
  }
  return added
}

export async function deletePhoto(id) {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const req = tx('photos', 'readwrite', db).delete(id)
    req.onsuccess = () => resolve()
    req.onerror = () => reject(req.error)
  })
}

export function blobToUrl(blob) {
  return URL.createObjectURL(blob)
}

export async function getWishes() {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const req = tx('wishes', 'readonly', db).getAll()
    req.onsuccess = () => resolve(req.result.sort((a, b) => a.createdAt - b.createdAt))
    req.onerror = () => reject(req.error)
  })
}

export async function addWish({ icon, title, text }) {
  const db = await openDB()
  const wish = { id: crypto.randomUUID(), icon, title, text, createdAt: Date.now() }
  return new Promise((resolve, reject) => {
    const req = tx('wishes', 'readwrite', db).add(wish)
    req.onsuccess = () => resolve(wish)
    req.onerror = () => reject(req.error)
  })
}

export async function deleteWish(id) {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const req = tx('wishes', 'readwrite', db).delete(id)
    req.onsuccess = () => resolve()
    req.onerror = () => reject(req.error)
  })
}

export async function getSetting(key) {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const req = tx('settings', 'readonly', db).get(key)
    req.onsuccess = () => resolve(req.result?.value ?? null)
    req.onerror = () => reject(req.error)
  })
}

export async function setSetting(key, value) {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const req = tx('settings', 'readwrite', db).put({ key, value })
    req.onsuccess = () => resolve()
    req.onerror = () => reject(req.error)
  })
}

export async function saveHeroPhoto(file) {
  const db = await openDB()
  const entry = { key: 'heroPhoto', value: { blob: file, mimeType: file.type } }
  return new Promise((resolve, reject) => {
    const req = tx('settings', 'readwrite', db).put(entry)
    req.onsuccess = () => resolve(blobToUrl(file))
    req.onerror = () => reject(req.error)
  })
}

export async function loadHeroPhoto() {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const req = tx('settings', 'readonly', db).get('heroPhoto')
    req.onsuccess = () => {
      const v = req.result?.value
      resolve(v?.blob ? blobToUrl(v.blob) : null)
    }
    req.onerror = () => reject(req.error)
  })
}
