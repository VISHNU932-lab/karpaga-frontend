
'use client'
import { useEffect, useState } from 'react'
import { adminCreateCoupon } from '../../../lib/api'

export default function AdminCoupons(){
  const [code, setCode] = useState('WELCOME10')
  const [type, setType] = useState<'percent'|'flat'>('percent')
  const [value, setValue] = useState(10)
  const [msg, setMsg] = useState<string|undefined>()

  useEffect(()=>{ const t=localStorage.getItem('admin_token'); if(!t){ location.href='/admin/login' } }, [])

  async function add(){
    const r = await adminCreateCoupon({ code, type, value })
    if(r?.ok) setMsg('Coupon created'); else setMsg(r?.error || 'Failed')
  }

  return (
    <main className="container" style={{padding:'24px 0'}}>
      <h1 style={{fontWeight:900}}>Coupons</h1>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr 1fr',gap:8, maxWidth:720}}>
        <input placeholder="CODE" value={code} onChange={e=>setCode(e.target.value.toUpperCase())} />
        <select value={type} onChange={e=>setType(e.target.value as any)}>
          <option value="percent">Percent %</option>
          <option value="flat">Flat ₹</option>
        </select>
        <input type="number" value={value} onChange={e=>setValue(Number(e.target.value))} />
        <button className="btn" onClick={add}>Add Coupon</button>
      </div>
      {msg && <div style={{marginTop:8}}>{msg}</div>}
      <div style={{marginTop:16}}>
        <a className="btn" href="/admin">Back to Products</a>
        <a className="btn" href="/admin/orders" style={{marginLeft:8}}>Orders</a>
      </div>
    </main>
  )
}
