import { useCallback, useEffect, useRef, useState } from 'react'
import { DEFAULT_WISHES } from '../data/wishes'
import { addWish, deleteWish, getWishes } from '../utils/wishStorage'

function WishCard({ icon, title, text, delay, custom, onDelete }) {
  const ref = useRef()
  const [vis, setVis] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVis(true)
          obs.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`wcard${vis ? ' vis' : ''}`}
      style={{ transitionDelay: vis ? `${delay}ms` : '0ms' }}
    >
      <div className="wcard-shine" />
      {custom && (
        <button type="button" className="wcard-del" onClick={onDelete} aria-label="Remove wish">
          ✕
        </button>
      )}
      <div className="wcard-icon">{icon}</div>
      <div className="wcard-title">{title}</div>
      <div className="wcard-text">{text}</div>
      <div className="wcard-bot" />
    </div>
  )
}

export default function WishesSection() {
  const [customWishes, setCustomWishes] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ icon: '💝', title: '', text: '' })

  const loadCustom = useCallback(async () => {
    const list = await getWishes()
    setCustomWishes(list)
  }, [])

  useEffect(() => {
    loadCustom()
  }, [loadCustom])

  const allWishes = [...DEFAULT_WISHES, ...customWishes]

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSaved(false)
    if (!form.title.trim() || !form.text.trim()) {
      setError('Please fill in the title and your wish.')
      return
    }
    setSaving(true)
    try {
      await addWish(form)
      setForm({ icon: '💝', title: '', text: '' })
      setShowForm(false)
      setSaved(true)
      await loadCustom()
      setTimeout(() => setSaved(false), 3000)
    } catch (err) {
      setError(err.message || 'Could not save wish. Try again.')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id) {
    await deleteWish(id)
    await loadCustom()
  }

  return (
    <section className="section">
      <div className="sec-label">&gt; DEPLOYING: wishes.json</div>
      <h2 className="sec-title">
        Everything I Wish <span className="acc">For Princess Meron</span>
      </h2>
      <p className="sec-desc">
        {allWishes.length} wishes for the woman who is my everything 💖
      </p>

      <div className="wish-add-wrap">
        {!showForm ? (
          <button type="button" className="wish-add-btn" onClick={() => setShowForm(true)}>
            + Add a Wish For Princess Meron
          </button>
        ) : (
          <form className="wish-form" onSubmit={handleSubmit}>
            <div className="wish-form-row">
              <label>
                Icon
                <input
                  value={form.icon}
                  onChange={(e) => setForm({ ...form, icon: e.target.value })}
                  className="wish-icon-input"
                  inputMode="text"
                />
              </label>
              <label className="wish-title-input">
                Title
                <input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. The One I'll Put a Ring On"
                  required
                />
              </label>
            </div>
            <label>
              Your wish
              <textarea
                value={form.text}
                onChange={(e) => setForm({ ...form, text: e.target.value })}
                placeholder="Write from your heart for Princess Meron..."
                rows={4}
                required
              />
            </label>
            {error && <p className="wish-error">{error}</p>}
            <div className="wish-form-actions">
              <button type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Save Wish 💝'}
              </button>
              <button type="button" className="btn-ghost" onClick={() => setShowForm(false)}>
                Cancel
              </button>
            </div>
          </form>
        )}
        {saved && <p className="wish-success">Wish saved for Princess Meron 💝</p>}
      </div>

      <div className="wishes-grid">
        {allWishes.map((w, i) => (
          <WishCard
            key={w.id}
            icon={w.icon}
            title={w.title}
            text={w.text}
            delay={i * 80}
            custom={!String(w.id).startsWith('default')}
            onDelete={() => handleDelete(w.id)}
          />
        ))}
      </div>
    </section>
  )
}
