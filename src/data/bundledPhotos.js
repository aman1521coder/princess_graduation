const photoModules = import.meta.glob('../assets/photos/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const BUNDLED_PHOTOS = Object.entries(photoModules).map(([path, url]) => ({
  id: path,
  url,
  name: path.split('/').pop(),
}))

export const DEFAULT_HERO =
  photoModules['../assets/photos/princess-647c0a0c-81cc-4ba3-9c3c-6079631e52c2.png'] ??
  BUNDLED_PHOTOS[0]?.url ??
  null
