import { API_BASE } from '../lib/api'
async function getData(){ const res = await fetch(`${API_BASE}/products`,{cache:'no-store'}); return res.json() }
export default async function Home(){ const data = await getData(); return <main className="container">
  <h1>Welcome to KARPAGA ENTERPRISES</h1>
  <div className="grid">{data.items?.map((p:any)=>(<a className="card" key={p.id} href={`/products/${p.id}`}><div style={{height:120,background:'#f2f2f2',borderRadius:8}} /><h4>{p.title}</h4><div>₹{p.price}</div></a>))}</div>
</main> }