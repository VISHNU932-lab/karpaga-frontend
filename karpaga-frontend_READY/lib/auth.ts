'use client'
export function saveAuth(token:string, user:any){ localStorage.setItem('token', token); localStorage.setItem('user', JSON.stringify(user)) }
export function getToken(){ return typeof window==='undefined' ? '' : localStorage.getItem('token') || '' }
export function getUser(){ if(typeof window==='undefined') return null; const u = localStorage.getItem('user'); return u? JSON.parse(u): null }
export async function apiGet(path:string){ const token = getToken(); const res = await fetch((process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000/api')+path,{ headers: token? {'Authorization':`Bearer ${token}`} : {} , cache:'no-store'}); return res.json() }
export async function apiPost(path:string, data:any){ const token = getToken(); const res = await fetch((process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000/api')+path,{ method:'POST', headers:{'Content-Type':'application/json', ...(token? {'Authorization':`Bearer ${token}`} : {})}, body: JSON.stringify(data)}); return res.json() }
