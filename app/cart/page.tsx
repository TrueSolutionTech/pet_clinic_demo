"use client"

import React, { useState, useEffect, Suspense } from "react"
import Link from "next/link"
import { useSearchParams, useRouter } from "next/navigation"
import { useStore, CartItem } from "@/lib/store-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { toast } from "sonner"

function CartContent() {
  const { cart, removeFromCart, updateCartQuantity, createOrder, isLoaded } = useStore()
  const searchParams = useSearchParams()
  const router = useRouter()

  // Form states
  const [customerName, setCustomerName] = useState("")
  const [customerEmail, setCustomerEmail] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")
  const [customerAddress, setCustomerAddress] = useState("")
  const [vehicleModel, setVehicleModel] = useState("") 

  // Payment states
  const [cardName, setCardName] = useState("")
  const [cardNumber, setCardNumber] = useState("")
  const [cardExpiry, setCardExpiry] = useState("")
  const [cardCvv, setCardCvv] = useState("")

  // Checkout flow states
  const [step, setStep] = useState<"cart" | "checkout" | "processing" | "confirmed">("cart")
  const [confirmedOrder, setConfirmedOrder] = useState<any>(null)
  const [paymentMsg, setPaymentMsg] = useState("")

  // Check URL query parameters
  useEffect(() => {
    const isCheckout = searchParams.get("checkout") === "true"
    if (isCheckout && cart.length > 0) {
      setStep("checkout")
    }
  }, [searchParams, cart])

  // Calculations
  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0)
  const tax = subtotal * 0.08 
  const shipping = subtotal > 1500 ? 0 : 150 
  const total = subtotal + tax + shipping

  const handleCheckoutClick = () => {
    if (cart.length === 0) {
      toast.error("Your bag is empty.")
      return
    }
    setStep("checkout")
  }

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!customerName || !customerEmail || !customerPhone || !customerAddress || !vehicleModel) {
      toast.error("Please fill in all delivery details.")
      return
    }

    if (!cardName || cardNumber.length < 12 || !cardExpiry || cardCvv.length < 3) {
      toast.error("Please enter valid card details.")
      return
    }

    // Start payment processing animation
    setStep("processing")
    setPaymentMsg("Connecting to Secure Merchant Gateway...")

    setTimeout(() => {
      setPaymentMsg("Verifying Card Authenticity & Available Balance...")
      
      setTimeout(() => {
        setPaymentMsg("Registering invoice with Apex Athletics Ledger...")
        
        setTimeout(() => {
          // Complete payment & create order
          const paymentRef = `TXN-${Math.floor(10000000 + Math.random() * 90000000)}`
          
          try {
            const order = createOrder({
              customerName,
              customerEmail,
              customerPhone,
              customerAddress,
              vehicleModel, 
              items: cart,
              subtotal,
              tax,
              total,
              paymentMethod: "Credit Card",
              paymentReference: paymentRef,
              paymentStatus: "Paid"
            })
            
            setConfirmedOrder(order)
            setStep("confirmed")
            toast.success("Payment authorized! Order successfully placed.")
          } catch (err) {
            console.error(err)
            toast.error("Order creation failed. Check product stock limits.")
            setStep("checkout")
          }
        }, 1000)
      }, 1000)
    }, 1000)
  }

  if (!isLoaded) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontFamily: "var(--sans)", color: "#777" }}>
        Loading Cart...
      </div>
    )
  }

  return (
    <div className="container" style={{ marginTop: "30px", minHeight: "65vh" }}>
      {/* Checkout step visualizer */}
      <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "40px", fontFamily: "var(--display)", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", flexWrap: "wrap", width: "100%" }}>
        <span style={{ fontWeight: "800", color: step === "cart" ? "var(--primary)" : "var(--muted-foreground)", borderBottom: step === "cart" ? "2px solid var(--primary)" : "none", paddingBottom: "5px" }}>1. Shopping Bag</span>
        <span style={{ color: "var(--muted-foreground)" }}>➔</span>
        <span style={{ fontWeight: "800", color: step === "checkout" ? "var(--primary)" : "var(--muted-foreground)", borderBottom: step === "checkout" ? "2px solid var(--primary)" : "none", paddingBottom: "5px" }}>2. Delivery & Payment</span>
        <span style={{ color: "var(--muted-foreground)" }}>➔</span>
        <span style={{ fontWeight: "800", color: step === "confirmed" ? "var(--primary)" : "var(--muted-foreground)", borderBottom: step === "confirmed" ? "2px solid var(--primary)" : "none", paddingBottom: "5px" }}>3. Confirmed</span>
      </div>

      {/* CART STEP */}
      {step === "cart" && (
        <div>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 0" }}>
              <h2 style={{ fontSize: "28px", marginBottom: "15px", fontStyle: "italic" }}>Your Bag is Empty</h2>
              <p style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "var(--muted-foreground)", marginBottom: "30px" }}>No premium equipment has been added yet.</p>
              <Link href="/products" className="btn">Continue Showroom Browsing</Link>
            </div>
          ) : (
            <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
              {/* Cart Items list */}
              <div style={{ flex: "2 1 600px" }}>
                <h3 style={{ fontSize: "18px", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "25px", borderBottom: "1px solid var(--border)", paddingBottom: "10px", color: "var(--foreground)", fontStyle: "italic" }}>
                  Selected Roster Items
                </h3>
                
                {cart.map((item) => (
                  <div key={item.product.id} className="cart-item-card" style={{ display: "flex", gap: "20px", padding: "20px 0", borderBottom: "1px solid var(--border)", alignItems: "center", flexWrap: "wrap", width: "100%" }}>
                    {/* Left: Image */}
                    <div style={{ width: "80px", height: "90px", overflow: "hidden", border: "1px solid var(--border)", borderRadius: "4px", backgroundColor: "var(--card)", flexShrink: 0 }}>
                      <img src={item.product.image} alt={item.product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                    
                    {/* Middle: Details & Info */}
                    <div style={{ flex: "1 1 200px" }}>
                      <h4 style={{ fontSize: "14px", color: "var(--foreground)", marginBottom: "4px", fontFamily: "var(--display)" }}>
                        {item.product.name}
                      </h4>
                      <p style={{ fontSize: "11px", color: "var(--muted-foreground)", fontFamily: "var(--sans)", marginBottom: "2px" }}>SKU: {item.product.sku}</p>
                      <p style={{ fontSize: "11px", color: "var(--muted-foreground)", fontFamily: "var(--sans)" }}>Brand: {item.product.brand} | Intended: {item.product.intendedUse}</p>
                      
                      {/* Mobile Price Display */}
                      <p className="mobile-only-price" style={{ display: "none", fontSize: "15px", color: "var(--foreground)", fontWeight: "800", fontFamily: "var(--display)", marginTop: "6px" }}>
                        ₹{(item.product.price * item.quantity).toLocaleString()}
                      </p>
                    </div>

                    {/* Right: Actions & Controls Row */}
                    <div className="cart-item-actions-row" style={{ display: "flex", alignItems: "center", gap: "15px", justifyContent: "space-between", width: "auto" }}>
                      {/* Quantity selectors with 44px tap targets */}
                      <div style={{ display: "flex", alignItems: "center", border: "1px solid var(--border)", borderRadius: "4px", backgroundColor: "var(--card)" }}>
                        <button 
                          type="button"
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          style={{ background: "none", border: "none", width: "40px", height: "44px", cursor: "pointer", color: "var(--foreground)", fontSize: "18px", display: "flex", alignItems: "center", justifyContent: "center" }}
                        >
                          -
                        </button>
                        <span style={{ width: "35px", textAlign: "center", fontSize: "14px", fontFamily: "var(--sans)", color: "var(--foreground)", fontWeight: "700" }}>{item.quantity}</span>
                        <button 
                          type="button"
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          style={{ background: "none", border: "none", width: "40px", height: "44px", cursor: "pointer", color: "var(--foreground)", fontSize: "18px", display: "flex", alignItems: "center", justifyContent: "center" }}
                        >
                          +
                        </button>
                      </div>

                      {/* Desktop Price display */}
                      <div className="desktop-only-price" style={{ width: "100px", textAlign: "right" }}>
                        <p style={{ fontSize: "16px", color: "var(--foreground)", fontWeight: "800", fontFamily: "var(--display)" }}>
                          ₹{(item.product.price * item.quantity).toLocaleString()}
                        </p>
                      </div>

                      {/* Remove Button with 44px tap target */}
                      <div>
                        <button 
                          type="button"
                          onClick={() => {
                            removeFromCart(item.product.id)
                            toast.success("Item removed from cart.")
                          }}
                          style={{ background: "none", border: "none", color: "var(--muted-foreground)", fontSize: "24px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", height: "44px", width: "44px" }}
                          title="Remove item"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary Card */}
              <div style={{ flex: "1 1 300px", backgroundColor: "var(--card)", padding: "24px", height: "fit-content", border: "1px solid var(--border)", borderRadius: "8px" }}>
                <h3 style={{ fontSize: "16px", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "20px", borderBottom: "1px solid var(--border)", paddingBottom: "10px", color: "var(--foreground)", fontStyle: "italic" }}>
                  Invoice Summary
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "15px", fontSize: "13px", fontFamily: "var(--sans)", color: "var(--muted-foreground)", marginBottom: "20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Subtotal</span>
                    <span style={{ color: "var(--foreground)", fontWeight: "600" }}>₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Sales Tax (8%)</span>
                    <span style={{ color: "var(--foreground)", fontWeight: "600" }}>₹{tax.toLocaleString()}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Premium Shipping</span>
                    <span style={{ color: "var(--foreground)", fontWeight: "600" }}>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "16px", color: "var(--foreground)", fontWeight: "800", borderTop: "1px solid var(--border)", paddingTop: "15px", fontFamily: "var(--display)" }}>
                    <span>Grand Total</span>
                    <span style={{ color: "var(--primary)" }}>₹{total.toLocaleString()}</span>
                  </div>
                </div>
                <button 
                  onClick={handleCheckoutClick}
                  className="btn"
                  style={{ width: "100%", textAlign: "center", padding: "14px 0", fontSize: "11px", letterSpacing: "2px" }}
                >
                  Proceed to Checkout
                </button>
                <p style={{ fontSize: "10px", color: "var(--muted-foreground)", textAlign: "center", marginTop: "12px", fontFamily: "var(--sans)", lineHeight: "1.4" }}>
                  Securely processed via SSL. Free premium shipping automatically applies to sports orders over ₹1,500.
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* CHECKOUT STEP */}
      {step === "checkout" && (
        <form onSubmit={handleCheckoutSubmit} style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
          {/* Left: Input forms */}
          <div style={{ flex: "2 1 600px", display: "flex", flexDirection: "column", gap: "30px" }}>
            {/* Delivery Coordinates */}
            <div style={{ border: "1px solid var(--border)", padding: "24px", backgroundColor: "var(--card)", borderRadius: "8px" }}>
              <h3 style={{ fontSize: "16px", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "25px", borderBottom: "1px solid var(--border)", paddingBottom: "10px", color: "var(--foreground)", fontStyle: "italic" }}>
                1. Delivery & Custom Fitting Verification
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Athlete Full Name *</label>
                  <input type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="e.g. Gurpreet Singh" required style={{ width: "100%", padding: "12px", border: "1px solid var(--border)", borderRadius: "4px", outline: "none", fontSize: "13px", fontFamily: "var(--sans)", backgroundColor: "var(--background)", color: "var(--foreground)", minHeight: "44px" }} />
                </div>
                <div className="checkout-form-grid">
                  <div>
                    <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Email Address *</label>
                    <input type="email" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} placeholder="e.g. gurpreet@singh.com" required style={{ width: "100%", padding: "12px", border: "1px solid var(--border)", borderRadius: "4px", outline: "none", fontSize: "13px", fontFamily: "var(--sans)", backgroundColor: "var(--background)", color: "var(--foreground)", minHeight: "44px" }} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Contact Number *</label>
                    <input type="tel" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="e.g. +91 98960 12345" required style={{ width: "100%", padding: "12px", border: "1px solid var(--border)", borderRadius: "4px", outline: "none", fontSize: "13px", fontFamily: "var(--sans)", backgroundColor: "var(--background)", color: "var(--foreground)", minHeight: "44px" }} />
                  </div>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Shipping Delivery Address *</label>
                  <input type="text" value={customerAddress} onChange={(e) => setCustomerAddress(e.target.value)} placeholder="e.g. House 14, Sector 15, Panchkula, Haryana" required style={{ width: "100%", padding: "12px", border: "1px solid var(--border)", borderRadius: "4px", outline: "none", fontSize: "13px", fontFamily: "var(--sans)", backgroundColor: "var(--background)", color: "var(--foreground)", minHeight: "44px" }} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Primary Sport / Target Discipline * (For custom gear alignment)</label>
                  <input type="text" value={vehicleModel} onChange={(e) => setVehicleModel(e.target.value)} placeholder="e.g. Cricket Professional Match / Marathon Long Distance" required style={{ width: "100%", padding: "12px", border: "1px solid var(--border)", borderRadius: "4px", outline: "none", fontSize: "13px", fontFamily: "var(--sans)", backgroundColor: "var(--background)", color: "var(--foreground)", minHeight: "44px" }} />
                </div>
              </div>
            </div>

            {/* Payment Details */}
            <div style={{ border: "1px solid var(--border)", padding: "24px", backgroundColor: "var(--card)", borderRadius: "8px" }}>
              <h3 style={{ fontSize: "16px", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "25px", borderBottom: "1px solid var(--border)", paddingBottom: "10px", color: "var(--foreground)", fontStyle: "italic" }}>
                2. Secure Card Checkout Gateway
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Cardholder Full Name *</label>
                  <input type="text" value={cardName} onChange={(e) => setCardName(e.target.value)} placeholder="e.g. Gurpreet Singh" required style={{ width: "100%", padding: "12px", border: "1px solid var(--border)", borderRadius: "4px", outline: "none", fontSize: "13px", fontFamily: "var(--sans)", backgroundColor: "var(--background)", color: "var(--foreground)", minHeight: "44px" }} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Credit Card Number *</label>
                  <input type="text" value={cardNumber} onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, ""))} placeholder="16 Digit Number" maxLength={16} required style={{ width: "100%", padding: "12px", border: "1px solid var(--border)", borderRadius: "4px", outline: "none", fontSize: "13px", fontFamily: "var(--sans)", backgroundColor: "var(--background)", color: "var(--foreground)", minHeight: "44px" }} />
                </div>
                <div className="checkout-form-grid">
                  <div>
                    <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Card Expiration *</label>
                    <input type="text" value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} placeholder="MM/YY" maxLength={5} required style={{ width: "100%", padding: "12px", border: "1px solid var(--border)", borderRadius: "4px", outline: "none", fontSize: "13px", fontFamily: "var(--sans)", backgroundColor: "var(--background)", color: "var(--foreground)", minHeight: "44px" }} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>CVV Security Code *</label>
                    <input type="password" value={cardCvv} onChange={(e) => setCardCvv(e.target.value)} placeholder="***" maxLength={3} required style={{ width: "100%", padding: "12px", border: "1px solid var(--border)", borderRadius: "4px", outline: "none", fontSize: "13px", fontFamily: "var(--sans)", backgroundColor: "var(--background)", color: "var(--foreground)", minHeight: "44px" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Checkout Summary & submit */}
          <div style={{ flex: "1 1 300px" }}>
            <div style={{ backgroundColor: "var(--card)", padding: "24px", border: "1px solid var(--border)", borderRadius: "8px", position: "sticky", top: "100px" }}>
              <h3 style={{ fontSize: "16px", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "20px", borderBottom: "1px solid var(--border)", paddingBottom: "10px", color: "var(--foreground)", fontStyle: "italic" }}>
                Roster Invoice
              </h3>
              
              {/* Items in summary */}
              <div style={{ maxHeight: "150px", overflowY: "auto", marginBottom: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
                {cart.map(item => (
                  <div key={item.product.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontFamily: "var(--sans)", color: "var(--muted-foreground)" }}>
                    <span style={{ maxWidth: "180px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.quantity} x {item.product.name}</span>
                    <span style={{ color: "var(--foreground)", fontWeight: "600" }}>₹{(item.product.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "13px", fontFamily: "var(--sans)", color: "var(--muted-foreground)", borderTop: "1px solid var(--border)", paddingTop: "15px", marginBottom: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Subtotal</span>
                  <span style={{ color: "var(--foreground)" }}>₹{subtotal.toLocaleString()}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Sales Tax</span>
                  <span style={{ color: "var(--foreground)" }}>₹{tax.toLocaleString()}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Premium Shipping</span>
                  <span style={{ color: "var(--foreground)" }}>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "16px", color: "var(--foreground)", fontWeight: "800", borderTop: "1px solid var(--border)", paddingTop: "12px", fontFamily: "var(--display)" }}>
                  <span>Total Amount</span>
                  <span style={{ color: "var(--primary)" }}>₹{total.toLocaleString()}</span>
                </div>
              </div>

              <button 
                type="submit" 
                className="btn" 
                style={{ width: "100%", textAlign: "center", padding: "14px 0", fontSize: "11px", letterSpacing: "2px" }}
              >
                🔒 Confirm Payment
              </button>
              <button 
                type="button" 
                onClick={() => setStep("cart")} 
                style={{ width: "100%", background: "none", border: "none", textDecoration: "underline", color: "var(--muted-foreground)", fontSize: "11px", marginTop: "15px", cursor: "pointer", fontFamily: "var(--sans)", fontWeight: "600" }}
              >
                Return to Bag Summary
              </button>
            </div>
          </div>
        </form>
      )}

      {/* PROCESSING SCREEN */}
      {step === "processing" && (
        <div style={{ textAlign: "center", padding: "100px 0", maxWidth: "600px", margin: "0 auto" }}>
          {/* Spinning indicator */}
          <div style={{
            width: "50px",
            height: "50px",
            border: "3px solid var(--border)",
            borderTop: "3px solid var(--primary)",
            borderRadius: "50%",
            margin: "0 auto 30px",
            animation: "spin 1.2s linear infinite"
          }} />
          <h3 style={{ fontSize: "20px", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "15px", fontStyle: "italic", color: "var(--foreground)" }}>
            Authorizing Transaction
          </h3>
          <p style={{ fontFamily: "var(--sans)", fontSize: "13px", color: "var(--muted-foreground)" }}>
            {paymentMsg}
          </p>
          <p style={{ fontFamily: "var(--sans)", fontSize: "10px", color: "var(--primary)", marginTop: "20px", fontWeight: "700" }}>
            DO NOT RELOAD THIS PAGE. SECURE SECURE VAULT CONNECTED.
          </p>

          <style jsx global>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      )}

      {/* CONFIRMED STEP */}
      {step === "confirmed" && confirmedOrder && (
        <div style={{ textAlign: "center", padding: "60px 0", maxWidth: "700px", margin: "0 auto" }}>
          {/* Glowing Success Circle */}
          <div style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            border: "2px solid var(--accent)",
            boxShadow: "0 0 15px var(--accent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 30px",
            color: "var(--accent)",
            fontSize: "36px",
            fontWeight: "900"
          }}>
            ✓
          </div>
          
          <h2 style={{ fontSize: "26px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "15px", fontStyle: "italic", color: "var(--foreground)" }}>
            Apex Gear Reserved
          </h2>
          <p style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "var(--muted-foreground)", marginBottom: "30px", lineHeight: "1.6" }}>
            Congratulations, <strong>{confirmedOrder.customerName}</strong>. Your transaction reference <strong>{confirmedOrder.paymentReference}</strong> has been secured in the vault logs.
          </p>

          {/* Order Details Card */}
          <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", padding: "30px", textAlign: "left", marginBottom: "40px", borderRadius: "8px" }}>
            <h3 style={{ fontSize: "14px", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "15px", borderBottom: "1px solid var(--border)", paddingBottom: "10px", color: "var(--foreground)", fontStyle: "italic" }}>
              Order Credentials
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", fontSize: "12px", fontFamily: "var(--sans)", color: "var(--muted-foreground)", flexWrap: "wrap" }}>
              <div>
                <p style={{ marginBottom: "5px" }}><strong>Order Reference ID:</strong> <span style={{ color: "var(--foreground)", fontWeight: "700" }}>{confirmedOrder.id}</span></p>
                <p style={{ marginBottom: "5px" }}><strong>Fitting Discipline:</strong> {confirmedOrder.vehicleModel}</p>
                <p><strong>Method:</strong> {confirmedOrder.paymentMethod} (Secure SSL)</p>
              </div>
              <div>
                <p style={{ marginBottom: "5px" }}><strong>Shipping Destination:</strong></p>
                <p style={{ lineHeight: "1.4", color: "var(--foreground)", fontWeight: "500" }}>{confirmedOrder.customerAddress}</p>
              </div>
            </div>
            <div style={{ marginTop: "20px", borderTop: "1px dashed var(--border)", paddingTop: "15px", fontSize: "11px", color: "var(--muted-foreground)", lineHeight: "1.6" }}>
              💡 <strong>Instant Tracking:</strong> You can check your shipping and prep status directly inside the <Link href="/orders" style={{ color: "var(--primary)", fontWeight: "700", textDecoration: "underline" }}>My Account / Order Tracker Dashboard</Link> using your order ID.
            </div>
          </div>

          <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href={`/orders?id=${confirmedOrder.id}`} className="btn" style={{ fontSize: "11px", letterSpacing: "1.5px" }}>
              Go to Order Dashboard
            </Link>
            <Link href="/products" className="btn btn-secondary" style={{ fontSize: "11px", letterSpacing: "1.5px" }}>
              Return to Showroom
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default function CartPage() {
  return (
    <>
      <Header />
      <Suspense fallback={
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontFamily: "var(--sans)", color: "#777" }}>
          Loading your cart...
        </div>
      }>
        <CartContent />
      </Suspense>
      <Footer />
    </>
  )
}
