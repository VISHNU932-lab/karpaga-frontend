'use client'
import { useState } from 'react'
import { createOrder, createPaymentOrder, applyCoupon } from '../../lib/api'
import { loadRazorpay } from '../../lib/pay'

export default function Checkout(){
  const [paymentMethod, setPM] = useState<'cod'|'upi'|'card'>('cod')
  const [placing, setPlacing] = useState(false)
  const [order, setOrder] = useState<any>(null)
  const [coupon, setCoupon] = useState('')
  const [discount, setDiscount] = useState(0)
  const [msg, setMsg] = useState<string|undefined>()

  async function place(){
    setPlacing(true); setMsg(undefined)
    // TODO: integrate real cart; for now, user will buy demo product if no cart
    const res = await createOrder({
      items: [{ productId: 'demo', qty: 1 }],
      paymentMethod,
      address: { line1: 'Customer Address' }
    })
    setOrder(res?.order)
    if(paymentMethod==='cod'){
      setPlacing(false)
      setMsg('Order placed with Cash on Delivery.')
      return
    }
    try{
      const amountPaise = Math.round((res?.order?.total || 0) * 100) || 10000
      const payOrder = await createPaymentOrder(amountPaise)
      const Razorpay: any = await loadRazorpay()
      const key = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_xxxxx'
      if(Razorpay && payOrder?.order?.id){
        const rzp = new Razorpay({
          key,
          amount: amountPaise,
          currency: 'INR',
          name: 'Karpaga Enterprises',
          description: 'Order Payment',
          order_id: payOrder.order.id,
          handler: function (response:any){
            setMsg('Payment successful. Razorpay Payment ID: '+response.razorpay_payment_id)
          },
          prefill: { name: 'Customer', email: 'customer@example.com', contact: '9999999999' },
          theme: { color: '#1a73e8' }
        })
        rzp.open()
      }else{
        setMsg('Could not initiate payment.')
      }
    }catch(err:any){
      setMsg('Payment failed to start.')
    }finally{
      setPlacing(false)
    }
  }

  return (
    <main className="container" style={{padding:'24px 0'}}>
      <h1>Checkout</h1>
      <div style={{display:'grid',gridTemplateColumns:'1fr',gap:12,maxWidth:480}}>
      <div style={{display:'flex',gap:8}}>
        <input placeholder='Coupon code' value={coupon} onChange={e=>setCoupon(e.target.value)} />
        <button className='btn' onClick={async()=>{ const res = await applyCoupon(coupon, (order?.total||0)); if(res?.ok){ setDiscount(res.discount); setMsg(`Coupon applied: -₹${res.discount}`) } else { setMsg('Invalid coupon') } }}>Apply</button>
      </div>

        <label style={{display:'flex',gap:8,alignItems:'center'}}>
          <input type="radio" name="pm" checked={paymentMethod==='cod'} onChange={()=>setPM('cod')} /> Cash on Delivery (COD)
        </label>
        <label style={{display:'flex',gap:8,alignItems:'center'}}>
          <input type="radio" name="pm" checked={paymentMethod==='upi'} onChange={()=>setPM('upi')} /> UPI (PhonePe / GPay / Paytm)
        </label>
        <label style={{display:'flex',gap:8,alignItems:'center'}}>
          <input type="radio" name="pm" checked={paymentMethod==='card'} onChange={()=>setPM('card')} /> Card / Netbanking
        </label>
        <button className="btn" disabled={placing} onClick={place}>{placing? 'Processing...' : 'Pay Now / Place Order'}</button>
        {order && <div style={{marginTop:12, fontSize:14}}>Order: <strong>{order.id}</strong> — Method: {order.paymentMethod.toUpperCase()}</div>}
        {msg && <div style={{marginTop:8}}>{msg}</div>}
      </div>
    </main>
  )
}
