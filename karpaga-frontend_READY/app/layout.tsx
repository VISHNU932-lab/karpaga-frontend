import Footer from '../components/Footer'
export const metadata = { title: 'Karpaga Enterprises', description: 'Official store' }
import './globals.css'
export default function RootLayout({children}
        <Footer />:{children: React.ReactNode}){
  return (
    <html lang="en">
      <head><title>Karpaga Enterprises</title><meta name="description" content="Karpaga Enterprises — Online shopping. Owned by Mr. Vishnukumar S." /><meta name="x-ownership" content="Karpaga Enterprises — Owner: Mr. Vishnukumar S" /><link rel="icon" href="/favicon.png" /></head>
      <body>
      <header className="header">
        <a href="/" className="brand">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{color:'#fff'}}><path d="M7 4h-2l-1 2h2l3.6 7.59-1.35 2.45A1.99 1.99 0 0 0 10 19h9v-2H10.42a.25.25 0 0 1-.22-.37L11 14h6a2 2 0 0 0 1.79-1.11l3.58-6.49A1 1 0 0 0 21.5 5H7.42L7 4zM7 20a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/></svg>
          <span style={{fontWeight:900, letterSpacing:.3}}>KARPAGA <span style={{color:'#FFC107'}}>ENTERPRISES</span></span>
          <span className="badge">Marketplace</span>
        </a>
        <div className="search"><input type="search" placeholder="Search products, brands and more…" /></div>
        <div style={{display:'flex', gap:12}}>
          <a href="/auth/login">Login</a>
          <a href="/seller" title="Sell on KARPAGA">Sell</a>
          <a href="/checkout">Cart</a>
        </div>
      </header>
      <nav className="navbar">
        <a href="/">Home</a>
        <a href="/products">Categories</a>
        <a href="/offers">Offers</a>
        <a href="/seller">Sell on KARPAGA</a>
        <a href="/orders">Orders</a>
        <a href="/help">Help</a>
      </nav>
      {children}
        <Footer />
      <footer className="footer">
        <div className="inner">
          <div><h4>About</h4><a href="/about">About Us</a><br/><a href="/contact">Contact Us</a><br/><a href="/policies/terms">Terms & Conditions</a><br/><a href="/policies/privacy">Privacy Policy</a></div>
          <div><h4>Popular Categories</h4><a href="/products?cat=electronics">Electronics</a><br/><a href="/products?cat=fashion">Fashion</a><br/><a href="/products?cat=home">Home & Kitchen</a><br/><a href="/products?cat=beauty">Beauty</a></div>
          <div><h4>Seller</h4><a href="/seller">Seller Dashboard</a><br/><a href="/seller/register">Become a Seller</a><br/><a href="/help">Support</a></div>
          <div><h4>Contact</h4><div>support@karpaga-enterprises.example</div><div>+91-00000-00000</div><div>Made with ❤️ in India</div></div>
        </div>
          <div><h4>Legal</h4><a href="/legal">Legal & Compliance</a></div>
        </div>
        <div className="footer-bottom">© 2025 Karpaga Enterprises — Owned by Mr. Vishnukumar S. All rights reserved.<br/>Powered by Karpaga Enterprises — Owner: Mr. Vishnukumar S.</div>
      </footer>
      </body>
    </html>
  )
}
