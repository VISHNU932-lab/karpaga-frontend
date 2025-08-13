
export default function Footer(){
  return (
    <footer style={{borderTop:'1px solid #e5e7eb', marginTop:24}}>
      <div className="container" style={{display:'grid', gap:8, padding:'16px 0'}}>
        <div style={{fontWeight:800}}>Karpaga Enterprises</div>
        <div style={{color:'#667085'}}>Owned & operated by <strong>MR VISHNUKUMAR S</strong></div>
        <div style={{color:'#667085'}}>Karpaga Enterprises Pvt Ltd, No 15 A, Bagathsing Street, Mamandur</div>
        <div style={{color:'#667085'}}>Email: <a href="mailto:karpagaenterprises@gmail.com">karpagaenterprises@gmail.com</a> • Phone: <a href="tel:+919360557619">+91 93605 57619</a></div>
        <div style={{color:'#98a2b3', fontSize:12}}>© {new Date().getFullYear()} Karpaga Enterprises. All rights reserved.</div>
      </div>
    </footer>
  )
}
