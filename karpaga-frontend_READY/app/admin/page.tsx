'use client'
import { useState, useEffect } from 'react'
import { listProducts, createProductFD } from '../../lib/api'

export default function Admin(){
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  async function load(){ setItems(await listProducts()) }
  useEffect(()=>{ load() }, [])

  async function onSubmit(e:any){
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    setLoading(true)
    const res = await createProductFD(fd)
    setLoading(false)
    if(res?.ok){ e.currentTarget.reset(); load() }
    else alert('Failed to create product')
  }

  return (
    <main className="container" style={{padding:'24px 0'}}>
      <h1>Admin Dashboard</h1>
      <h2>Add Product</h2>
      <form onSubmit={onSubmit} style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:24}}>
        <input name="title" placeholder="Title" required />
        <input name="category" placeholder="Category" />
        <textarea name="description" placeholder="Description" style={{gridColumn:'1/3'}} />
        <input name="price" type="number" step="0.01" placeholder="Price" required />
        <input name="stock" type="number" placeholder="Stock" required />
        <input name="images" type="file" accept="image/*" multiple style={{gridColumn:'1/3'}} />
        <button disabled={loading} className="btn">{loading? 'Saving...' : 'Save Product'}</button>
      </form>

      <h2>Products</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:16}}>
        {items.map(p => (
          <div key={p.id} style={{border:'1px solid #e5e7eb',borderRadius:12,padding:12}}>
            <div style={{aspectRatio:'1/1',background:'#f2f4f7',borderRadius:8,overflow:'hidden'}}>
              {p.images?.[0] && <img src={p.images[0]} alt={p.title} />}
            </div>
            <div style={{fontWeight:700, marginTop:8}}>{p.title}</div>
            <div>₹{p.price}</div>
            <div style={{fontSize:12, color:'#667085'}}>{p.stock>0 ? 'In stock' : 'Out of stock'}</div>
          </div>
        ))}
      </div>
    </main>
  )
}
