export const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000/api';

export async function listProducts(){
  const r = await fetch(`${API_BASE}/products`, { cache: 'no-store' })
  const j = await r.json(); return j.items || []
}

export async function getProduct(id: string){
  const r = await fetch(`${API_BASE}/products/${id}`, { cache: 'no-store' })
  return await r.json()
}

export async function createProductFD(fd: FormData){
  const r = await fetch(`${API_BASE}/products`, { method:'POST', body: fd })
  return await r.json()
}

export async function addReview(productId: string, data: {rating:number, text:string, author?:string}){
  const r = await fetch(`${API_BASE}/reviews/${productId}`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data) })
  return await r.json()
}

export async function createOrder(data: any){
  const r = await fetch(`${API_BASE}/orders`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data)})
  return await r.json()
}


export async function applyCoupon(code:string, total:number){
  const r = await fetch(`${API_BASE}/coupons/apply`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ code, total }) })
  return await r.json()
}

export async function adminCreateCoupon(data:any){
  const r = await fetch(`${API_BASE}/coupons`, { method:'POST', headers:{ 'Content-Type':'application/json', ...authHeaders() }, body: JSON.stringify(data) })
  return await r.json()
}

export async function trackOrder(id:string, phone?:string){
  const url = new URL(`${API_BASE}/orders/${id}`)
  if(phone) url.searchParams.set('phone', phone)
  const r = await fetch(url.toString())
  return await r.json()
}
