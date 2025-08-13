
'use client'
import { useEffect, useMemo, useState } from 'react'
import { listAdminOrders } from '../../../lib/api'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts'

function summarize(orders:any[]){
  const map:Record<string,number> = {}
  let revenue=0
  for(const o of orders){
    const key = new Date(o.createdAt).toISOString().slice(0,10)
    revenue += Number(o.total||0)
    map[key] = (map[key]||0) + Number(o.total||0)
  }
  return { revenue, count: orders.length, chart: Object.entries(map).sort(([a],[b])=>a<b?-1:1).map(([date,value])=>({date, value})) }
}

export default function AdminDashboard(){
  const [items, setItems] = useState<any[]>([])
  useEffect(()=>{ const t=localStorage.getItem('admin_token'); if(!t){ location.href='/admin/login'; return } (async()=>{ const j = await listAdminOrders(); setItems(j.items||[]) })() }, [])
  const data = useMemo(()=> summarize(items), [items])

  return (
    <main className="container" style={{padding:'24px 0'}}>
      <h1 style={{fontWeight:900}}>Dashboard</h1>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
        <div style={{border:'1px solid #e5e7eb',borderRadius:16,padding:16}}>
          <div style={{color:'var(--muted)'}}>Total Revenue</div>
          <div style={{fontSize:28,fontWeight:900}}>₹{data.revenue}</div>
        </div>
        <div style={{border:'1px solid #e5e7eb',borderRadius:16,padding:16}}>
          <div style={{color:'var(--muted)'}}>Total Orders</div>
          <div style={{fontSize:28,fontWeight:900}}>{data.count}</div>
        </div>
      </div>
      <div style={{height:320, marginTop:16, border:'1px solid #e5e7eb', borderRadius:16, padding:16}}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data.chart}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#1a73e8" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div style={{marginTop:16}}>
        <a className="btn" href="/admin/orders">Manage Orders</a>
        <a className="btn" href="/admin">Manage Products</a>
      </div>
    </main>
  )
}
