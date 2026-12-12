"use client"

import { useState, useEffect } from "react"

const products = [
  { id: 1, name: "Macallan 18 Year", category: "whiskey", type: "Single Malt Scotch", price: 329.99, image: "https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400&h=500&fit=crop", description: "Rich dried fruits, ginger, and chocolate orange notes.", rating: 4.9, featured: true },
  { id: 2, name: "Dom Pérignon 2013", category: "wine", type: "Champagne", price: 249.99, image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=400&h=500&fit=crop", description: "Elegant with white flowers and citrus.", rating: 4.8, featured: true },
  { id: 3, name: "Clase Azul Reposado", category: "tequila", type: "Reposado Tequila", price: 169.99, image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400&h=500&fit=crop", description: "Smooth agave with vanilla and caramel.", rating: 4.7, featured: true },
  { id: 4, name: "Hendricks Gin", category: "gin", type: "Scottish Gin", price: 39.99, image: "https://images.unsplash.com/photo-1608885898957-a559228e8749?w=400&h=500&fit=crop", description: "Cucumber and rose petals.", rating: 4.6, featured: false },
  { id: 5, name: "Opus One 2019", category: "wine", type: "Napa Valley Red", price: 449.99, image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=500&fit=crop", description: "Blackcurrant, violets, and graphite.", rating: 4.9, featured: true },
  { id: 6, name: "Grey Goose VX", category: "vodka", type: "Cognac-Infused Vodka", price: 79.99, image: "https://images.unsplash.com/photo-1613063054442-7e7c7a83316c?w=400&h=500&fit=crop", description: "Smooth vodka with cognac depth.", rating: 4.5, featured: false },
  { id: 7, name: "Yamazaki 12 Year", category: "whiskey", type: "Japanese Whisky", price: 189.99, image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400&h=500&fit=crop", description: "Peach and Mizunara oak notes.", rating: 4.8, featured: true },
  { id: 8, name: "Remy Martin XO", category: "cognac", type: "Cognac", price: 219.99, image: "https://images.unsplash.com/photo-1598018553943-93a291e0a787?w=400&h=500&fit=crop", description: "Jasmine and candied orange.", rating: 4.7, featured: false },
]

const categories = [
  { id: "all", name: "All Spirits", icon: "✦" },
  { id: "whiskey", name: "Whiskey", icon: "🥃" },
  { id: "wine", name: "Wine", icon: "🍷" },
  { id: "tequila", name: "Tequila", icon: "🌵" },
  { id: "vodka", name: "Vodka", icon: "❄️" },
  { id: "gin", name: "Gin", icon: "🌿" },
  { id: "cognac", name: "Cognac", icon: "🍂" },
]

function AgeModal({ onVerify }) {
  const [step, setStep] = useState(1)
  const [month, setMonth] = useState("")
  const [day, setDay] = useState("")
  const [year, setYear] = useState("")
  const [error, setError] = useState("")
  const [idUploaded, setIdUploaded] = useState(false)
  const [idConfirmed, setIdConfirmed] = useState(false)
  const [verifying, setVerifying] = useState(false)

  const validateDOB = () => {
    const m = parseInt(month), d = parseInt(day), y = parseInt(year)
    if (!m || m < 1 || m > 12) { setError("Enter valid month (01-12)"); return }
    if (!d || d < 1 || d > 31) { setError("Enter valid day (01-31)"); return }
    if (!y || year.length !== 4) { setError("Enter valid 4-digit year"); return }
    const birth = new Date(y, m - 1, d)
    const today = new Date()
    let age = today.getFullYear() - birth.getFullYear()
    if (today.getMonth() < birth.getMonth() || (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) age--
    if (age >= 21) { setError(""); setStep(2) }
    else setError("You must be 21 or older")
  }

  const verifyID = () => {
    if (!idUploaded) { setError("Please choose a sample file"); return }
    if (!idConfirmed) { setError("Please confirm your information"); return }
    setVerifying(true)
    setTimeout(() => onVerify(), 1500)
  }

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #0a0a0a 0%, #1a1510 50%, #0a0a0a 100%)" }}>
      <div style={{ background: "linear-gradient(145deg, rgba(20,18,15,0.98), rgba(10,10,10,0.99))", border: "1px solid rgba(212,175,55,0.3)", padding: "50px", maxWidth: "520px", width: "90%", textAlign: "center", position: "relative" }}>
        <div style={{ position: "absolute", top: 15, left: 15, width: 30, height: 30, borderTop: "2px solid #d4af37", borderLeft: "2px solid #d4af37" }} />
        <div style={{ position: "absolute", top: 15, right: 15, width: 30, height: 30, borderTop: "2px solid #d4af37", borderRight: "2px solid #d4af37" }} />
        <div style={{ position: "absolute", bottom: 15, left: 15, width: 30, height: 30, borderBottom: "2px solid #d4af37", borderLeft: "2px solid #d4af37" }} />
        <div style={{ position: "absolute", bottom: 15, right: 15, width: 30, height: 30, borderBottom: "2px solid #d4af37", borderRight: "2px solid #d4af37" }} />

        <div style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 14, letterSpacing: 8, color: "#d4af37", marginBottom: 10 }}>✦ NYC ✦</div>
        <h1 style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 38, fontWeight: 400, color: "#fff", margin: "0 0 8px", letterSpacing: 3 }}>Wine Spring</h1>
        <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 15, color: "rgba(212,175,55,0.8)", letterSpacing: 4, textTransform: "uppercase", marginBottom: 30 }}>Fine Wines & Spirits</p>

        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 15, marginBottom: 30 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#d4af37", border: "2px solid #d4af37", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, color: "#0a0a0a" }}>{step > 1 ? "✓" : "1"}</div>
            <span style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 13, color: "#d4af37" }}>Date of Birth</span>
          </div>
          <div style={{ width: 40, height: 1, background: step >= 2 ? "#d4af37" : "rgba(255,255,255,0.2)" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: step >= 2 ? "#d4af37" : "transparent", border: `2px solid ${step >= 2 ? "#d4af37" : "rgba(255,255,255,0.3)"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, color: step >= 2 ? "#0a0a0a" : "#666" }}>2</div>
            <span style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 13, color: step >= 2 ? "#d4af37" : "#666" }}>ID Verification</span>
          </div>
        </div>

        {step === 1 && (
          <>
            <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 18, color: "#c9c9c9", marginBottom: 25 }}>Please enter your date of birth</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", alignItems: "center", marginBottom: 25 }}>
              <div style={{ textAlign: "center" }}>
                <input type="text" value={month} onChange={e => setMonth(e.target.value.replace(/\D/g, "").slice(0, 2))} placeholder="MM" style={{ width: 70, padding: "15px 10px", fontSize: 22, fontFamily: "Playfair Display, Georgia, serif", textAlign: "center", background: "rgba(0,0,0,0.4)", border: "1px solid rgba(212,175,55,0.3)", color: "#fff", outline: "none", letterSpacing: 4 }} />
                <div style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 11, color: "#666", marginTop: 8 }}>Month</div>
              </div>
              <span style={{ color: "#d4af37", fontSize: 24, marginBottom: 20 }}>/</span>
              <div style={{ textAlign: "center" }}>
                <input type="text" value={day} onChange={e => setDay(e.target.value.replace(/\D/g, "").slice(0, 2))} placeholder="DD" style={{ width: 70, padding: "15px 10px", fontSize: 22, fontFamily: "Playfair Display, Georgia, serif", textAlign: "center", background: "rgba(0,0,0,0.4)", border: "1px solid rgba(212,175,55,0.3)", color: "#fff", outline: "none", letterSpacing: 4 }} />
                <div style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 11, color: "#666", marginTop: 8 }}>Day</div>
              </div>
              <span style={{ color: "#d4af37", fontSize: 24, marginBottom: 20 }}>/</span>
              <div style={{ textAlign: "center" }}>
                <input type="text" value={year} onChange={e => setYear(e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="YYYY" style={{ width: 100, padding: "15px 10px", fontSize: 22, fontFamily: "Playfair Display, Georgia, serif", textAlign: "center", background: "rgba(0,0,0,0.4)", border: "1px solid rgba(212,175,55,0.3)", color: "#fff", outline: "none", letterSpacing: 4 }} />
                <div style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 11, color: "#666", marginTop: 8 }}>Year</div>
              </div>
            </div>
            {error && <p style={{ color: "#e74c3c", fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 14, marginBottom: 20 }}>{error}</p>}
            <button onClick={validateDOB} style={{ padding: "16px 50px", fontSize: 14, fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 600, letterSpacing: 4, textTransform: "uppercase", background: "linear-gradient(135deg, #d4af37, #b8962e)", color: "#0a0a0a", border: "none", cursor: "pointer" }}>Continue</button>
          </>
        )}

        {step === 2 && (
          <>
            <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 18, color: "#c9c9c9", marginBottom: 25 }}>Demo only. Never select a real ID.</p>
            <label style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "30px 20px", background: idUploaded ? "rgba(212,175,55,0.1)" : "rgba(0,0,0,0.3)", border: `2px dashed ${idUploaded ? "#d4af37" : "rgba(212,175,55,0.3)"}`, cursor: "pointer", marginBottom: 25 }}>
              {idUploaded ? (
                <>
                  <div style={{ width: 50, height: 50, borderRadius: "50%", background: "#d4af37", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 15 }}><span style={{ fontSize: 24, color: "#0a0a0a" }}>✓</span></div>
                  <span style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 16, color: "#d4af37" }}>Sample selected</span>
                </>
              ) : (
                <>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.5" style={{ marginBottom: 15 }}><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="M15 8h2" /><path d="M15 12h2" /><path d="M7 16h10" /></svg>
                  <span style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 16, color: "#fff", marginBottom: 8 }}>Select a sample file</span>
                  <span style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 13, color: "#666" }}>Dummy image or PDF only</span>
                </>
              )}
              <input type="file" accept="image/*,.pdf" onChange={(event) => setIdUploaded(Boolean(event.target.files?.length))} style={{ display: "none" }} />
            </label>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 25, textAlign: "left", padding: "0 10px" }}>
              <input type="checkbox" checked={idConfirmed} onChange={e => setIdConfirmed(e.target.checked)} style={{ width: 20, height: 20, accentColor: "#d4af37", cursor: "pointer", marginTop: 2 }} />
              <label style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 14, color: "#999", lineHeight: 1.5, cursor: "pointer" }} onClick={() => setIdConfirmed(!idConfirmed)}>I confirm that my ID is valid and I am at least 21 years of age.</label>
            </div>
            {error && <p style={{ color: "#e74c3c", fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 14, marginBottom: 20 }}>{error}</p>}
            <div style={{ display: "flex", gap: 15, justifyContent: "center" }}>
              <button onClick={() => setStep(1)} style={{ padding: "16px 30px", fontSize: 14, fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", background: "transparent", color: "#888", border: "1px solid rgba(255,255,255,0.2)", cursor: "pointer" }}>Back</button>
              <button onClick={verifyID} disabled={verifying} style={{ padding: "16px 40px", fontSize: 14, fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 600, letterSpacing: 4, textTransform: "uppercase", background: verifying ? "#888" : "linear-gradient(135deg, #d4af37, #b8962e)", color: "#0a0a0a", border: "none", cursor: verifying ? "wait" : "pointer" }}>{verifying ? "Verifying..." : "Verify & Enter"}</button>
            </div>
          </>
        )}
        <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 11, color: "#555", marginTop: 25 }}>Your information is encrypted and secure.</p>
      </div>
    </div>
  )
}

function ProductCard({ product, onAddToCart }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{ background: "linear-gradient(145deg, #141210, #0d0d0d)", border: "1px solid rgba(212,175,55,0.1)", overflow: "hidden", transition: "all 0.4s", transform: hovered ? "translateY(-10px)" : "translateY(0)" }}>
      <div style={{ position: "relative", height: 320, overflow: "hidden" }}>
        <img src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s", transform: hovered ? "scale(1.1)" : "scale(1)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,10,10,0.9), transparent 50%)" }} />
        <button onClick={() => onAddToCart(product)} style={{ position: "absolute", bottom: 20, left: "50%", transform: `translateX(-50%) translateY(${hovered ? 0 : 20}px)`, opacity: hovered ? 1 : 0, padding: "12px 30px", fontSize: 11, fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", background: "#d4af37", color: "#0a0a0a", border: "none", cursor: "pointer", transition: "all 0.3s", whiteSpace: "nowrap" }}>Add to Cart</button>
      </div>
      <div style={{ padding: 25 }}>
        <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "#d4af37", marginBottom: 8 }}>{product.type}</p>
        <h3 style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 22, fontWeight: 400, color: "#fff", margin: "0 0 10px" }}>{product.name}</h3>
        <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 14, color: "#888", lineHeight: 1.6, marginBottom: 15 }}>{product.description}</p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 24, color: "#fff" }}>${product.price.toFixed(2)}</span>
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}><span style={{ color: "#d4af37", fontSize: 14 }}>★</span><span style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 14, color: "#888" }}>{product.rating}</span></div>
        </div>
      </div>
    </div>
  )
}

function CartSidebar({ isOpen, onClose, cart, updateQty, removeItem }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 2000, opacity: isOpen ? 1 : 0, visibility: isOpen ? "visible" : "hidden", transition: "all 0.3s" }} />
      <div style={{ position: "fixed", top: 0, right: 0, bottom: 0, width: 450, maxWidth: "100%", background: "linear-gradient(145deg, #141210, #0a0a0a)", zIndex: 2001, transform: isOpen ? "translateX(0)" : "translateX(100%)", transition: "transform 0.4s", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: 30, borderBottom: "1px solid rgba(212,175,55,0.2)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 28, fontWeight: 400, color: "#fff", margin: 0 }}>Your Selection</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#888", fontSize: 28, cursor: "pointer" }}>×</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 30px" }}>
          {cart.length === 0 ? <div style={{ textAlign: "center", padding: "60px 20px", color: "#666", fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 18 }}>Your cart is empty</div> : cart.map(item => (
            <div key={item.id} style={{ display: "flex", gap: 20, padding: "20px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
              <img src={item.image} alt={item.name} style={{ width: 80, height: 100, objectFit: "cover" }} />
              <div style={{ flex: 1 }}>
                <h4 style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 18, fontWeight: 400, color: "#fff", margin: "0 0 5px" }}>{item.name}</h4>
                <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 13, color: "#d4af37", margin: "0 0 15px" }}>{item.type}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
                  <div style={{ display: "flex", alignItems: "center", border: "1px solid rgba(255,255,255,0.2)" }}>
                    <button onClick={() => updateQty(item.id, item.quantity - 1)} style={{ background: "none", border: "none", color: "#fff", padding: "8px 12px", cursor: "pointer", fontSize: 16 }}>−</button>
                    <span style={{ padding: "0 10px", color: "#fff", fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 16 }}>{item.quantity}</span>
                    <button onClick={() => updateQty(item.id, item.quantity + 1)} style={{ background: "none", border: "none", color: "#fff", padding: "8px 12px", cursor: "pointer", fontSize: 16 }}>+</button>
                  </div>
                  <button onClick={() => removeItem(item.id)} style={{ background: "none", border: "none", color: "#666", cursor: "pointer", fontSize: 12, fontFamily: "Cormorant Garamond, Georgia, serif", letterSpacing: 1, textTransform: "uppercase" }}>Remove</button>
                </div>
              </div>
              <div style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 18, color: "#fff" }}>${(item.price * item.quantity).toFixed(2)}</div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div style={{ padding: 30, borderTop: "1px solid rgba(212,175,55,0.2)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <span style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 16, color: "#888", letterSpacing: 2, textTransform: "uppercase" }}>Subtotal</span>
              <span style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 28, color: "#fff" }}>${total.toFixed(2)}</span>
            </div>
            <button style={{ width: "100%", padding: 18, fontSize: 14, fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 600, letterSpacing: 4, textTransform: "uppercase", background: "linear-gradient(135deg, #d4af37, #b8962e)", color: "#0a0a0a", border: "none", cursor: "pointer" }}>Proceed to Checkout</button>
            <p style={{ textAlign: "center", fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 12, color: "#666", marginTop: 15 }}>Free delivery on orders over $200</p>
          </div>
        )}
      </div>
    </>
  )
}

export default function WineSpring() {
  const [verified, setVerified] = useState(false)
  const [page, setPage] = useState("home")
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [category, setCategory] = useState("all")
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      return [...prev, { ...product, quantity: 1 }]
    })
    setCartOpen(true)
  }

  const updateQty = (id, qty) => {
    if (qty < 1) return setCart(prev => prev.filter(item => item.id !== id))
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: qty } : item))
  }

  const removeItem = (id) => setCart(prev => prev.filter(item => item.id !== id))
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const filteredProducts = category === "all" ? products : products.filter(p => p.category === category)

  if (!verified) return <AgeModal onVerify={() => setVerified(true)} />

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a" }}>
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, padding: scrolled ? "15px 40px" : "25px 40px", background: scrolled ? "rgba(10,10,10,0.95)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(212,175,55,0.1)" : "none", transition: "all 0.4s", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div onClick={() => setPage("home")} style={{ cursor: "pointer" }}>
          <div style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 10, letterSpacing: 4, color: "#d4af37", textTransform: "uppercase" }}>✦ Tribeca, NYC ✦</div>
          <div style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 24, color: "#fff", letterSpacing: 2 }}>Wine Spring</div>
        </div>
        <nav style={{ display: "flex", gap: 40, fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 14, letterSpacing: 3, textTransform: "uppercase" }}>
          {[{ id: "home", label: "Home" }, { id: "shop", label: "Collection" }, { id: "about", label: "Our Story" }, { id: "contact", label: "Visit Us" }].map(item => (
            <button key={item.id} onClick={() => setPage(item.id)} style={{ background: "none", border: "none", color: page === item.id ? "#d4af37" : "#999", cursor: "pointer", padding: "5px 0", position: "relative", fontFamily: "inherit", fontSize: "inherit", letterSpacing: "inherit", textTransform: "inherit" }}>
              {item.label}
              {page === item.id && <span style={{ position: "absolute", bottom: -5, left: "50%", transform: "translateX(-50%)", width: 20, height: 1, background: "#d4af37" }} />}
            </button>
          ))}
        </nav>
        <button onClick={() => setCartOpen(true)} style={{ background: "none", border: "1px solid rgba(212,175,55,0.3)", padding: "12px 20px", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 14, letterSpacing: 2, textTransform: "uppercase" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 01-8 0" /></svg>
          Cart
          {cartCount > 0 && <span style={{ background: "#d4af37", color: "#0a0a0a", borderRadius: "50%", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600 }}>{cartCount}</span>}
        </button>
      </header>

      {page === "home" && (
        <>
          <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=1920&h=1080&fit=crop')", backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.3)" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(10,10,10,0.4), rgba(10,10,10,0.9))" }} />
            <div style={{ position: "relative", textAlign: "center", maxWidth: 900, padding: "0 40px" }}>
              <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 16, letterSpacing: 8, textTransform: "uppercase", color: "#d4af37", marginBottom: 30 }}>Tribecas Premier Wine & Spirits Destination</p>
              <h1 style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: "clamp(48px, 8vw, 100px)", fontWeight: 400, color: "#fff", margin: "0 0 30px", lineHeight: 1.1 }}>Discover the Art of<br /><span style={{ color: "#d4af37", fontStyle: "italic" }}>Fine Spirits</span></h1>
              <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 22, color: "#b0b0b0", maxWidth: 600, margin: "0 auto 50px", lineHeight: 1.8 }}>Discover an exceptional collection of fine wines, rare whiskeys, and artisanal spirits in the heart of Tribeca.</p>
              <div style={{ display: "flex", gap: 20, justifyContent: "center" }}>
                <button onClick={() => setPage("shop")} style={{ padding: "18px 45px", fontSize: 13, fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 600, letterSpacing: 4, textTransform: "uppercase", background: "linear-gradient(135deg, #d4af37, #b8962e)", color: "#0a0a0a", border: "none", cursor: "pointer" }}>Explore Collection</button>
                <button onClick={() => setPage("about")} style={{ padding: "18px 45px", fontSize: 13, fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 600, letterSpacing: 4, textTransform: "uppercase", background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,0.3)", cursor: "pointer" }}>Our Story</button>
              </div>
            </div>
          </section>

          <section style={{ padding: "120px 40px", background: "#0a0a0a" }}>
            <div style={{ maxWidth: 1400, margin: "0 auto" }}>
              <div style={{ textAlign: "center", marginBottom: 80 }}>
                <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 14, letterSpacing: 6, textTransform: "uppercase", color: "#d4af37", marginBottom: 15 }}>Hand-Selected</p>
                <h2 style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 48, fontWeight: 400, color: "#fff", margin: 0 }}>Featured Collection</h2>
                <div style={{ width: 60, height: 1, background: "#d4af37", margin: "30px auto 0" }} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 30 }}>
                {products.filter(p => p.featured).map(product => <ProductCard key={product.id} product={product} onAddToCart={addToCart} />)}
              </div>
              <div style={{ textAlign: "center", marginTop: 60 }}>
                <button onClick={() => setPage("shop")} style={{ padding: "16px 50px", fontSize: 13, fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 600, letterSpacing: 4, textTransform: "uppercase", background: "transparent", color: "#d4af37", border: "1px solid #d4af37", cursor: "pointer" }}>View Full Collection</button>
              </div>
            </div>
          </section>

          <footer style={{ background: "#050505", borderTop: "1px solid rgba(212,175,55,0.1)", padding: "80px 40px 40px" }}>
            <div style={{ maxWidth: 1400, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 60, marginBottom: 60 }}>
              <div>
                <div style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 10, letterSpacing: 4, color: "#d4af37", textTransform: "uppercase", marginBottom: 5 }}>✦ Tribeca, NYC ✦</div>
                <div style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 24, color: "#fff", letterSpacing: 2, marginBottom: 20 }}>Wine Spring</div>
                <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 16, color: "#666", lineHeight: 1.8 }}>Your neighborhood destination for exceptional wines and spirits at 80 Varick Street.</p>
              </div>
              <div>
                <div style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", color: "#d4af37", marginBottom: 25 }}>Explore</div>
                {["Collection", "New Arrivals", "Rare Finds", "Gift Sets"].map(link => <a key={link} href="#" style={{ display: "block", fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 16, color: "#888", textDecoration: "none", marginBottom: 12 }}>{link}</a>)}
              </div>
              <div>
                <div style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", color: "#d4af37", marginBottom: 25 }}>Services</div>
                {["Private Tastings", "Corporate Events", "Gift Wrapping", "Local Delivery"].map(link => <a key={link} href="#" style={{ display: "block", fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 16, color: "#888", textDecoration: "none", marginBottom: 12 }}>{link}</a>)}
              </div>
            </div>
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: 30, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 20, maxWidth: 1400, margin: "0 auto" }}>
              <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 13, color: "#555", margin: 0 }}>© 2024 Wine Spring. All rights reserved.</p>
              <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 13, color: "#555", margin: 0 }}>Must be 21+ to purchase.</p>
            </div>
          </footer>
        </>
      )}

      {page === "shop" && (
        <section style={{ minHeight: "100vh", paddingTop: 140, paddingBottom: 80, background: "#0a0a0a" }}>
          <div style={{ maxWidth: 1600, margin: "0 auto", padding: "0 40px" }}>
            <div style={{ textAlign: "center", marginBottom: 60 }}>
              <h1 style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 56, fontWeight: 400, color: "#fff", margin: "0 0 15px" }}>Our Collection</h1>
              <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 18, color: "#888" }}>Exceptional spirits from around the world</p>
            </div>
            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 10, marginBottom: 40 }}>
              {categories.map(cat => (
                <button key={cat.id} onClick={() => setCategory(cat.id)} style={{ padding: "12px 25px", fontSize: 13, fontFamily: "Cormorant Garamond, Georgia, serif", letterSpacing: 2, textTransform: "uppercase", background: category === cat.id ? "#d4af37" : "transparent", color: category === cat.id ? "#0a0a0a" : "#888", border: `1px solid ${category === cat.id ? "#d4af37" : "rgba(255,255,255,0.1)"}`, cursor: "pointer" }}>{cat.icon} {cat.name}</button>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 30 }}>
              {filteredProducts.map(product => <ProductCard key={product.id} product={product} onAddToCart={addToCart} />)}
            </div>
          </div>
        </section>
      )}

      {page === "about" && (
        <section style={{ minHeight: "100vh", paddingTop: 140, background: "#0a0a0a" }}>
          <div style={{ position: "relative", height: "60vh", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 80 }}>
            <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=1920&h=800&fit=crop')", backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.25)" }} />
            <div style={{ position: "relative", textAlign: "center", maxWidth: 800, padding: "0 40px" }}>
              <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 14, letterSpacing: 6, textTransform: "uppercase", color: "#d4af37", marginBottom: 20 }}>Our Story</p>
              <h1 style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 64, fontWeight: 400, color: "#fff", margin: "0 0 25px", lineHeight: 1.1 }}>Where Quality<br /><span style={{ fontStyle: "italic", color: "#d4af37" }}>Meets Passion</span></h1>
              <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 20, color: "#b0b0b0", lineHeight: 1.8 }}>Wine Spring is Tribecas trusted destination for discerning collectors and enthusiasts.</p>
            </div>
          </div>
          <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 40px 100px" }}>
            <h2 style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 36, fontWeight: 400, color: "#fff", marginBottom: 25 }}>Our Beginning</h2>
            <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 18, color: "#999", lineHeight: 1.9, marginBottom: 40 }}>Wine Spring was born from a simple belief: everyone deserves access to exceptional wines and spirits with personalized, knowledgeable service. Located in the heart of Tribeca at 80 Varick Street, weve built a reputation for curating an outstanding selection while making every customer feel at home.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 40, padding: "50px 0", borderTop: "1px solid rgba(212,175,55,0.2)", borderBottom: "1px solid rgba(212,175,55,0.2)" }}>
              {[{ num: "2,000+", label: "Wine Selections" }, { num: "500+", label: "Premium Spirits" }, { num: "5★", label: "Customer Rating" }].map((stat, i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 48, color: "#d4af37", marginBottom: 10 }}>{stat.num}</div>
                  <div style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 14, letterSpacing: 2, textTransform: "uppercase", color: "#888" }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {page === "contact" && (
        <section style={{ minHeight: "100vh", paddingTop: 160, paddingBottom: 100, background: "#0a0a0a" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
            <div style={{ textAlign: "center", marginBottom: 80 }}>
              <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 14, letterSpacing: 6, textTransform: "uppercase", color: "#d4af37", marginBottom: 15 }}>Get in Touch</p>
              <h1 style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 56, fontWeight: 400, color: "#fff", margin: 0 }}>Visit Our Store</h1>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
              <div>
                <div style={{ marginBottom: 50 }}>
                  <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 14, letterSpacing: 3, textTransform: "uppercase", color: "#d4af37", marginBottom: 15 }}>Location</h3>
                  <p style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 24, color: "#fff", lineHeight: 1.6 }}>80 Varick Street<br />New York, NY 10013</p>
                  <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 16, color: "#888", marginTop: 10 }}>Tribeca - Near Canal Street</p>
                </div>
                <div style={{ marginBottom: 50 }}>
                  <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 14, letterSpacing: 3, textTransform: "uppercase", color: "#d4af37", marginBottom: 15 }}>Hours</h3>
                  <div style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 18, color: "#999", lineHeight: 2 }}>
                    <p style={{ margin: 0 }}>Monday - Thursday: 10am - 9pm</p>
                    <p style={{ margin: 0 }}>Friday - Saturday: 10am - 10pm</p>
                    <p style={{ margin: 0 }}>Sunday: 12pm - 7pm</p>
                  </div>
                </div>
                <div>
                  <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 14, letterSpacing: 3, textTransform: "uppercase", color: "#d4af37", marginBottom: 15 }}>Contact</h3>
                  <p style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 18, color: "#999", lineHeight: 2 }}>Phone: (212) 555-WINE<br />Email: hello@winespring.nyc</p>
                </div>
              </div>
              <div style={{ background: "linear-gradient(145deg, #141210, #0d0d0d)", border: "1px solid rgba(212,175,55,0.2)", padding: 50 }}>
                <h2 style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: 32, fontWeight: 400, color: "#fff", marginBottom: 30 }}>Send a Message</h2>
                <div style={{ marginBottom: 25 }}>
                  <label style={{ display: "block", fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "#888", marginBottom: 10 }}>Your Name</label>
                  <input type="text" style={{ width: "100%", padding: 15, fontSize: 16, fontFamily: "Cormorant Garamond, Georgia, serif", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(212,175,55,0.2)", color: "#fff", outline: "none", boxSizing: "border-box" }} />
                </div>
                <div style={{ marginBottom: 25 }}>
                  <label style={{ display: "block", fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "#888", marginBottom: 10 }}>Email Address</label>
                  <input type="email" style={{ width: "100%", padding: 15, fontSize: 16, fontFamily: "Cormorant Garamond, Georgia, serif", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(212,175,55,0.2)", color: "#fff", outline: "none", boxSizing: "border-box" }} />
                </div>
                <div style={{ marginBottom: 30 }}>
                  <label style={{ display: "block", fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "#888", marginBottom: 10 }}>Message</label>
                  <textarea rows={5} style={{ width: "100%", padding: 15, fontSize: 16, fontFamily: "Cormorant Garamond, Georgia, serif", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(212,175,55,0.2)", color: "#fff", outline: "none", resize: "vertical", boxSizing: "border-box" }} />
                </div>
                <button onClick={() => alert("Thank you! We will be in touch soon.")} style={{ width: "100%", padding: 18, fontSize: 14, fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 600, letterSpacing: 4, textTransform: "uppercase", background: "linear-gradient(135deg, #d4af37, #b8962e)", color: "#0a0a0a", border: "none", cursor: "pointer" }}>Send Message</button>
              </div>
            </div>
          </div>
        </section>
      )}

      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} cart={cart} updateQty={updateQty} removeItem={removeItem} />
    </div>
  )
}
