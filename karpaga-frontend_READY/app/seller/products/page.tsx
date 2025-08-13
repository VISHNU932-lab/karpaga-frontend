'use client'
import { useEffect, useState } from 'react'
import { apiGet, apiPost, getUser } from '../../../lib/auth'
export default function SellerProducts(){ const user = getUser(); const [items,setItems]=useState<any[]>([]); const [title,setTitle]=useState(''); const [price,setPrice]=useState('')
useEffect(()=>{ apiGet('/products').then(d=>setItems(d.items||[])) },[])
if(!user) return <main className="container"><h2>Please login</h2></main>
if(user.role!=='seller' && user.role!=='admin') return <main className="container"><h2>Seller only</h2></main>
async function addProduct(){ const p = await apiPost('/products', {title,price,description:'',stock:10,thumbnail_url:''}); setItems([p,...items]); setTitle(''); setPrice('') }
return <main className="container"><h1>Seller Products</h1><div className="card" style={{display:'grid',gap:8,maxWidth:420}}><input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} /><input placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)} /><button className="btn-primary" onClick={addProduct}>Add Product</button></div><ul>{items.map((it:any)=>(<li key={it.id}>{it.title} — ₹{it.price}</li>))}</ul></main> }