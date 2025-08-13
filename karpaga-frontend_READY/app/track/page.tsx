
'use client'
import { useState } from 'react'
import { trackOrder } from '../../lib/api'

export default function Track(){
  const [id, setId] = useState('')
  const [phone, setPhone] = useState('')
  const [data, setData] = useState<any>(null)
  const [msg, setMsg] = useState<string|undefined>()

  async function go(){
    setMsg(undefined); setData(null)
    const r = await trackOrder(id, phone)
    if(r?.ok) setData(r.order); else setMsg(r?.error || 'Not found')
  }

  function Step({label, done}:{label:string, done:boolean}){
    return <div style={{display:'flex',alignItems:'center',gap:8}}><div style={{width:12,height:12,borderRadius:6,background: done? '#16a34a':'#e5e7eb'}}></div>{label}</div>
  }

  const f = data?.fulfillmentStatus || 'Pending'
  const paid = data?.paymentStatus === 'Paid'

  return (
    <main className="container" style={{padding:'24px 0', maxWidth:720}}>
      <h1>Track your order</h1>
      <div style={{display:'flex', gap:8}}>
        <input placeholder="Order ID" value={id} onChange={e=>setId(e.target.value)} />
        <input placeholder="Phone (last 4 ok)" value={phone} onChange={e=>setPhone(e.target.value)} />
        <button className="btn" onClick={go}>Track</button>
      </div>
      {msg && <div style={{marginTop:8}}>{msg}</div>}
      {data && (
        <div style={{border:'1px solid #e5e7eb',borderRadius:12,padding:12,marginTop:12}}>
          <div><strong>Order:</strong> {data.id}</div>
          <div><strong>Date:</strong> {new Date(data.createdAt).toLocaleString()}</div>
          <div><strong>Payment:</strong> {data.paymentMethod?.toUpperCase()} / {data.paymentStatus}</div>
          <div style={{display:'grid',gap:6, marginTop:12}}>
            <Step label="Order Placed" done={true} />
            <Step label="Shipped" done={f==='Shipped' || f==='Delivered'} />
            <Step label="Delivered" done={f==='Delivered'} />
          </div>
          <div style={{marginTop:12}}><strong>Items:</strong> {data.items?.map((it:any)=> `${it.title}×${it.qty}`).join(', ')}</div>
          <div><strong>Total:</strong> ₹{data.total}</div>
        </div>
      )}
    </main>
  )
}
