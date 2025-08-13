import { API_BASE } from '../../../lib/api'

async function getProduct(id: string){
  const r = await fetch(`${API_BASE}/products/${id}`, { cache:'no-store' })
  if(!r.ok) return null
  return r.json()
}

export default async function ProductPage({ params }: any){
  const data = await getProduct(params.id)
  if(!data) return <main className="container" style={{padding:'24px 0'}}><h1>Product not found</h1></main>
  const p = data

  return (
    <main className="container" style={{padding:'24px 0'}}>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:24}}>
        <div style={{border:'1px solid #e5e7eb',borderRadius:12,padding:12}}>
          <div style={{aspectRatio:'1/1',overflow:'hidden',borderRadius:8,background:'#f6f8fb'}}>
            {p.images?.[0] && <img src={p.images[0]} alt={p.title} />}
          </div>
        </div>
        <div>
          <h1>{p.title}</h1>
          <div style={{fontSize:18, margin:'8px 0'}}>₹{p.price}</div>
          <div style={{fontSize:14, color:'#667085'}}>{p.stock>0 ? 'In stock' : 'Out of stock'}</div>
          <div style={{marginTop:8}}>⭐ {p.rating || 0} ({p.reviews?.length || 0} reviews)</div>
          <a href="/checkout" className="btn" style={{display:'inline-block',marginTop:12}}>Buy Now</a>
          <p style={{marginTop:16}}>{p.description}</p>
        </div>
      </div>

      <section style={{marginTop:24}}>
        <h2>Customer Reviews</h2>
        <div style={{display:'grid',gap:12}}>
          {(p.reviews||[]).map((r:any)=>(
            <div key={r.id} style={{border:'1px solid #e5e7eb',borderRadius:12,padding:12}}>
              <div>⭐ {r.rating} — <strong>{r.author}</strong></div>
              <div style={{fontSize:14, color:'#667085'}}>{new Date(r.createdAt).toLocaleString()}</div>
              <p>{r.text}</p>
            </div>
          ))}
          {(p.reviews||[]).length===0 && <div>No reviews yet.</div>}
        </div>
        <div style={{marginTop:16}}>
          <a className="btn" href={`/products/${p.id}/review`}>Write a review</a>
        </div>
      </section>
    </main>
  )
}
