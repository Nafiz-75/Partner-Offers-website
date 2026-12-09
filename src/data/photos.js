import photos from './photos.json'

export const photoIds = (slug) => Object.keys(photos).filter((k) => k.startsWith(`${slug}-`)).sort()
export const photoFor = (slug, i = 0) => { const ids = photoIds(slug); const pool = ids.length ? ids : allPhotoIds(); return pool[i % pool.length] }
export const photoMeta = (id) => photos[id]
export const allPhotoIds = () => Object.keys(photos).sort()
