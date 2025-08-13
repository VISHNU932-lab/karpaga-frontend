
'use client'
import { useEffect, useState } from 'react'
import { authHeaders } from '../../../lib/api'

export default function AdminImport(){
  const [msg, setMsg] = useState<string|undefined>()
  useEffect(()=>{ const t=localStorage.getItem('admin_token'); if(!t){ location.href='/admin/login' } }, [])

  async function upload(e:any){
    e.preventDefault()
    const f = e.target.file.files[0]
    if(!f) return
    const fd = new FormData()
    fd.append('file', f)
    const r = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/products/import`, { method:'POST', headers: authHeaders(), body: fd })
    const j = await r.json()
    setMsg(j?.ok? `Imported ${j.imported} products.` : (j?.error || 'Failed'))
  }

  return (
    <main className="container" style={{padding:'24px 0'}}>
      <h1 style={{fontWeight:900}}>Bulk Import Products</h1>
      <form onSubmit={upload}>
        <input name="file" type="file" accept=".csv" />
        <button className="btn" type="submit" style={{marginLeft:8}}>Upload CSV</button>
      </form>
      <div style={{marginTop:8}}>CSV headers: <code>title,description,price,category,stock,image</code></div>
      {msg && <div style={{marginTop:8}}>{msg}</div>}
      <div style={{marginTop:16}}>
        <a className="btn" href="/admin">Back to Products</a>
      </div>
    </main>
  )
}
