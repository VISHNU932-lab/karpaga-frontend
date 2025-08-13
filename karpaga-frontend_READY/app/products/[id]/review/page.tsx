'use client'
import { useState } from 'react'
import { addReview } from '../../../../lib/api'

export default function WriteReview({ params }: any){
  const [rating, setRating] = useState(5)
  const [text, setText] = useState('')
  const [author, setAuthor] = useState('Customer')
  const [saving, setSaving] = useState(false)
  const [ok, setOk] = useState(false)

  async function submit(e:any){
    e.preventDefault()
    setSaving(true)
    const res = await addReview(params.id, { rating, text, author })
    setSaving(false)
    setOk(!!res?.ok)
  }

  return (
    <main className="container" style={{padding:'24px 0', maxWidth:600}}>
      <h1>Write a review</h1>
      <form onSubmit={submit} style={{display:'grid',gap:12}}>
        <label>Author <input value={author} onChange={e=>setAuthor(e.target.value)} /></label>
        <label>Rating (1-5) <input type="number" min="1" max="5" value={rating} onChange={e=>setRating(Number(e.target.value))} /></label>
        <label>Review <textarea value={text} onChange={e=>setText(e.target.value)} rows={4} /></label>
        <button className="btn" disabled={saving}>{saving? 'Submitting...' : 'Submit Review'}</button>
      </form>
      {ok && <div style={{marginTop:12}}>Thank you! Your review was submitted.</div>}
    </main>
  )
}
