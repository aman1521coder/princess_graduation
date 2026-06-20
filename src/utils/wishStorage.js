const WISHES_KEY = 'meron-wishes'

function newId() {
  return crypto.randomUUID?.() ?? `wish-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export async function getWishes() {
  try {
    const raw = localStorage.getItem(WISHES_KEY)
    const list = raw ? JSON.parse(raw) : []
    return Array.isArray(list) ? list.sort((a, b) => a.createdAt - b.createdAt) : []
  } catch {
    return []
  }
}

export async function addWish({ icon, title, text }) {
  const wish = {
    id: newId(),
    icon: (icon || '💝').trim() || '💝',
    title: title.trim(),
    text: text.trim(),
    createdAt: Date.now(),
  }
  if (!wish.title || !wish.text) {
    throw new Error('Title and message are required')
  }
  const list = await getWishes()
  list.push(wish)
  localStorage.setItem(WISHES_KEY, JSON.stringify(list))
  return wish
}

export async function deleteWish(id) {
  const list = await getWishes()
  localStorage.setItem(
    WISHES_KEY,
    JSON.stringify(list.filter((w) => w.id !== id)),
  )
}
