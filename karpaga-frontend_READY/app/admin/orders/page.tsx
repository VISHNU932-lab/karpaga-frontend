
'use client'
import { useEffect, useState } from 'react'
import { listAdminOrders, updateAdminOrder } from '../../../lib/api'

export default function AdminOrders(){
  const [items, setItems] = useState<any[]>([])
  async function load(){ const j = await listAdminOrders(); setItems(j.items || []) }
  useEffect(()=>{ const t=localStorage.getItem('admin_token'); if(!t){ location.href='/admin/login'; return } load() }, [])

  return (
    <main className="container" style={{padding:'24px 0'}}>
      <h1 style={{fontWeight:900}}>Orders</h1>
      <div style={{display:'grid',gap:12}}>
        {items.map(o=>(
          <div key={o.id} style={{border:'1px solid #e5e7eb',borderRadius:12,padding:12}}>
            <div style={{display:'grid',gridTemplateColumns:'2fr 1fr 1fr',gap:12}}>
              <div>
                <div><strong>{o.customer?.name || '-'}</strong> — {o.customer?.phone || '-'}</div>
                <div style={{color:'#667085', fontSize:14}}>{o.address?.line1 || '-'}</div>
                <div style={{marginTop:8}}>{o.items?.map((it:any)=> <div key={it.title}>{it.title} × {it.qty} — ₹{it.price}</div>)}</div>
              </div>
              <div>
                <div>Order: <strong>{o.id}</strong></div>
                <div>Date: {new Date(o.createdAt).toLocaleString()}</div>
                <div>Payment: {(o.paymentMethod||'').toUpperCase()} / {o.paymentStatus}</div>
                <div>Total: ₹{o.total}</div>
              </div>
              <div style={{display:'grid',gap:8}}>
                <button className="btn" onClick={async()=>{ await updateAdminOrder(o.id,{fulfillmentStatus:'Shipped'}); load() }}>Mark Shipped</button>
                <button className="btn" onClick={async()=>{ await updateAdminOrder(o.id,{fulfillmentStatus:'Delivered'}); load() }}>Mark Delivered</button>
                <button className="btn" onClick={async()=>{ await updateAdminOrder(o.id,{fulfillmentStatus:'Cancelled'}); load() }}>Cancel</button>
              </div>
            </div>
          </div>
        ))}
        {items.length===0 && <div>No orders yet.</div>}
      </div>
      <div style={{marginTop:16}}>
        <a className="btn" href={`${process.env.NEXT_PUBLIC_API_BASE}/reports/sales.csv`} target="_blank">Download Sales (CSV)</a>
        <a className="btn" href={`${process.env.NEXT_PUBLIC_API_BASE}/reports/sales.html`} target="_blank" style={{marginLeft:8}}>Open Sales Report</a>
      </div>
    </main>
  )
}
