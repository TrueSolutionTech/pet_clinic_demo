"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useStore, CartItem } from "@/lib/store-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { toast } from "sonner"

export default function CartPage() {
  const { cart, removeFromCart, updateCartQuantity, createOrder, isLoaded } = useStore()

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

  // Calculations
  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0)
  const tax = subtotal * 0.08 // 8% sales tax
  const shipping = subtotal > 200 ? 0 : 30 // Free shipping over $200
  const total = subtotal + tax + shipping

  const handleCheckoutClick = () => {
    if (cart.length === 0) {
      toast.error("Your cart is empty.")
      return
    }
    setStep("checkout")
  }

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!customerName || !customerEmail || !customerPhone || !customerAddress || !vehicleModel) {
      toast.error("Please fill in all shipping details.")
      return
    }

    if (!cardName || cardNumber.length < 12 || !cardExpiry || cardCvv.length < 3) {
      toast.error("Please fill in valid payment credentials.")
      return
    }

    // Start payment processing animation
    setStep("processing")
    setPaymentMsg("Connecting to Secure Merchant Gateway...")

    setTimeout(() => {
      setPaymentMsg("Verifying Card Authenticity & Available Balance...")
      
      setTimeout(() => {
        setPaymentMsg("Registering invoice with Babji Solder Floor ledger...")
        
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
            toast.success("Payment authorized successfully! Order placed.")
          } catch (err) {
            console.error(err)
            toast.error("Order creation failed. Check inventory levels.")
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
    <>
      <Header />
      <div className="container" style={{ marginTop: "50px", minHeight: "65vh" }}>
        {/* Step headers */}
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginBottom: "50px", fontFamily: "var(--sans)", fontSize: "11px", textTransform: "uppercase", letterSpacing: "2px" }}>
          <span style={{ fontWeight: step === "cart" ? "600" : "normal", color: step === "cart" ? "var(--black)" : "#999", borderBottom: step === "cart" ? "1px solid var(--black)" : "none", paddingBottom: "5px" }}>1. Shopping Cart</span>
          <span>➔</span>
          <span style={{ fontWeight: step === "checkout" ? "600" : "normal", color: step === "checkout" ? "var(--black)" : "#999", borderBottom: step === "checkout" ? "1px solid var(--black)" : "none", paddingBottom: "5px" }}>2. Shipping & Payment</span>
          <span>➔</span>
          <span style={{ fontWeight: step === "confirmed" ? "600" : "normal", color: step === "confirmed" ? "var(--black)" : "#999", borderBottom: step === "confirmed" ? "1px solid var(--black)" : "none", paddingBottom: "5px" }}>3. Order Confirmed</span>
        </div>

        {/* CART STEP */}
        {step === "cart" && (
          <div>
            {cart.length === 0 ? (
              <div style={{ textAlign: "center", padding: "80px 0" }}>
                <h2 style={{ fontFamily: "var(--serif)", fontSize: "28px", marginBottom: "15px" }}>Your Bag is Empty</h2>
                <p style={{ fontFamily: "var(--sans)", fontSize: "13px", color: "#666", marginBottom: "30px" }}>No cooling assemblies or accessories have been added yet.</p>
                <Link href="/products" className="btn">Continue Showroom Browsing</Link>
              </div>
            ) : (
              <div style={{ display: "flex", gap: "50px", flexWrap: "wrap" }}>
                {/* Cart Items list */}
                <div style={{ flex: "2 1 600px" }}>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: "18px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "25px", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>
                    Your Selected Items
                  </h3>
                  
                  {cart.map((item) => (
                    <div key={item.product.id} style={{ display: "flex", gap: "25px", padding: "20px 0", borderBottom: "1px solid #eee", alignItems: "center", flexWrap: "wrap" }}>
                      {/* Image */}
                      <div style={{ width: "90px", height: "100px", overflow: "hidden", border: "1px solid #ddd", backgroundColor: "#f9f9f9" }}>
                        <img src={item.product.image} alt={item.product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                      
                      {/* Name & details */}
                      <div style={{ flex: 1, minWidth: "200px" }}>
                        <h4 style={{ fontFamily: "var(--serif)", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "5px" }}>
                          {item.product.name}
                        </h4>
                        <p style={{ fontSize: "11px", color: "#888", fontFamily: "var(--sans)", marginBottom: "4px" }}>SKU: {item.product.sku}</p>
                        <p style={{ fontSize: "11px", color: "#888", fontFamily: "var(--sans)" }}>Material: {item.product.material}</p>
                      </div>

                      {/* Quantity selector */}
                      <div style={{ display: "flex", alignItems: "center", border: "1px solid #ccc" }}>
                        <button 
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          style={{ background: "none", border: "none", width: "30px", height: "35px", cursor: "pointer" }}
                        >
                          -
                        </button>
                        <span style={{ width: "30px", textAlign: "center", fontSize: "13px", fontFamily: "var(--sans)" }}>{item.quantity}</span>
                        <button 
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          style={{ background: "none", border: "none", width: "30px", height: "35px", cursor: "pointer" }}
                        >
                          +
                        </button>
                      </div>

                      {/* Item Total Price */}
                      <div style={{ width: "100px", textAlign: "right" }}>
                        <p style={{ fontSize: "14px", fontFamily: "var(--sans)", color: "var(--black)", fontWeight: "500" }}>
                          ${(item.product.price * item.quantity).toLocaleString()}
                        </p>
                      </div>

                      {/* Remove Button */}
                      <div>
                        <button 
                          onClick={() => {
                            removeFromCart(item.product.id)
                            toast.success("Item removed from cart.")
                          }}
                          style={{ background: "none", border: "none", color: "#999", fontSize: "18px", cursor: "pointer", padding: "0 10px" }}
                          title="Remove item"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary Card */}
                <div style={{ flex: "1 1 300px", backgroundColor: "var(--grey-light)", padding: "30px", height: "fit-content", border: "1px solid #eee" }}>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: "16px", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "20px", borderBottom: "1px solid #ddd", paddingBottom: "10px" }}>
                    Order Summary
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "15px", fontSize: "13px", fontFamily: "var(--sans)", color: "#555", marginBottom: "20px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Subtotal</span>
                      <span>${subtotal.toLocaleString()}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Sales Tax (8%)</span>
                      <span>${tax.toLocaleString()}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Shipping</span>
                      <span>{shipping === 0 ? "FREE" : `$${shipping}`}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "15px", color: "var(--black)", fontWeight: "600", borderTop: "1px solid #ddd", paddingTop: "15px" }}>
                      <span>Grand Total</span>
                      <span>${total.toLocaleString()}</span>
                    </div>
                  </div>
                  <button 
                    onClick={handleCheckoutClick}
                    className="btn"
                    style={{ width: "100%", textAlign: "center", padding: "14px", fontSize: "11px", letterSpacing: "2px" }}
                  >
                    Proceed to Checkout
                  </button>
                  <p style={{ fontSize: "10px", color: "#888", textAlign: "center", marginTop: "12px", fontFamily: "var(--sans)", lineHeight: "1.4" }}>
                    Security certified checkout. Free shipping applies automatically to orders over $200.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* CHECKOUT STEP */}
        {step === "checkout" && (
          <form onSubmit={handleCheckoutSubmit} style={{ display: "flex", gap: "50px", flexWrap: "wrap" }}>
            {/* Left: Input forms */}
            <div style={{ flex: "2 1 600px", display: "flex", flexDirection: "column", gap: "40px" }}>
              {/* Shipping Address */}
              <div style={{ border: "1px solid #eee", padding: "35px", backgroundColor: "var(--white)" }}>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "16px", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "25px", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>
                  1. Shipping & Fitment Coordinates
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#777", marginBottom: "8px", fontWeight: "600" }}>FullName *</label>
                    <input type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="e.g. Gurpreet Singh" required style={{ width: "100%", padding: "10px", border: "1px solid #ddd", outline: "none", fontSize: "13px", fontFamily: "var(--sans)" }} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#777", marginBottom: "8px", fontWeight: "600" }}>Email Address *</label>
                      <input type="email" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} placeholder="e.g. gurpreet@singhtransport.com" required style={{ width: "100%", padding: "10px", border: "1px solid #ddd", outline: "none", fontSize: "13px", fontFamily: "var(--sans)" }} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#777", marginBottom: "8px", fontWeight: "600" }}>Contact Number *</label>
                      <input type="tel" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="e.g. +91 98123 45678" required style={{ width: "100%", padding: "10px", border: "1px solid #ddd", outline: "none", fontSize: "13px", fontFamily: "var(--sans)" }} />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#777", marginBottom: "8px", fontWeight: "600" }}>Delivery Address *</label>
                    <input type="text" value={customerAddress} onChange={(e) => setCustomerAddress(e.target.value)} placeholder="e.g. Plot 15, Transport Nagar, Rohtak, Haryana" required style={{ width: "100%", padding: "10px", border: "1px solid #ddd", outline: "none", fontSize: "13px", fontFamily: "var(--sans)" }} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#777", marginBottom: "8px", fontWeight: "600" }}>Vehicle Brand & Model * (For Assembly Validation)</label>
                    <input type="text" value={vehicleModel} onChange={(e) => setVehicleModel(e.target.value)} placeholder="e.g. Tata Signa 2823 Truck / Mahindra 575 DI Tractor" required style={{ width: "100%", padding: "10px", border: "1px solid #ddd", outline: "none", fontSize: "13px", fontFamily: "var(--sans)" }} />
                  </div>
                </div>
              </div>

              {/* Payment Details */}
              <div style={{ border: "1px solid #eee", padding: "35px", backgroundColor: "var(--white)" }}>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "16px", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "25px", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>
                  2. Secure Payment Gateway Simulation
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#777", marginBottom: "8px", fontWeight: "600" }}>Cardholder Name *</label>
                    <input type="text" value={cardName} onChange={(e) => setCardName(e.target.value)} placeholder="e.g. Gurpreet Singh" required style={{ width: "100%", padding: "10px", border: "1px solid #ddd", outline: "none", fontSize: "13px", fontFamily: "var(--sans)" }} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#777", marginBottom: "8px", fontWeight: "600" }}>Credit Card Number *</label>
                    <input type="text" value={cardNumber} onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, ""))} placeholder="16 Digit Number" maxLength={16} required style={{ width: "100%", padding: "10px", border: "1px solid #ddd", outline: "none", fontSize: "13px", fontFamily: "var(--sans)" }} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#777", marginBottom: "8px", fontWeight: "600" }}>Expiry Date *</label>
                      <input type="text" value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} placeholder="MM/YY" maxLength={5} required style={{ width: "100%", padding: "10px", border: "1px solid #ddd", outline: "none", fontSize: "13px", fontFamily: "var(--sans)" }} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#777", marginBottom: "8px", fontWeight: "600" }}>CVV Security Code *</label>
                      <input type="password" value={cardCvv} onChange={(e) => setCardCvv(e.target.value)} placeholder="***" maxLength={3} required style={{ width: "100%", padding: "10px", border: "1px solid #ddd", outline: "none", fontSize: "13px", fontFamily: "var(--sans)" }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Checkout Summary & submit */}
            <div style={{ flex: "1 1 300px" }}>
              <div style={{ backgroundColor: "var(--grey-light)", padding: "30px", border: "1px solid #eee", position: "sticky", top: "120px" }}>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "16px", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "20px", borderBottom: "1px solid #ddd", paddingBottom: "10px" }}>
                  Invoice Review
                </h3>
                
                {/* Items in summary */}
                <div style={{ maxHeight: "150px", overflowY: "auto", marginBottom: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  {cart.map(item => (
                    <div key={item.product.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontFamily: "var(--sans)", color: "#666" }}>
                      <span style={{ maxWidth: "180px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.quantity} x {item.product.name}</span>
                      <span>${(item.product.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "13px", fontFamily: "var(--sans)", color: "#555", borderTop: "1px solid #ddd", paddingTop: "15px", marginBottom: "20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Subtotal</span>
                    <span>${subtotal.toLocaleString()}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Sales Tax</span>
                    <span>${tax.toLocaleString()}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Shipping</span>
                    <span>{shipping === 0 ? "FREE" : `$${shipping}`}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "15px", color: "var(--black)", fontWeight: "600", borderTop: "1px solid #ddd", paddingTop: "12px" }}>
                    <span>Grand Total</span>
                    <span>${total.toLocaleString()}</span>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="btn" 
                  style={{ width: "100%", textAlign: "center", padding: "14px", fontSize: "11px", letterSpacing: "2px" }}
                >
                  Pay Securely Now
                </button>
                <button 
                  type="button" 
                  onClick={() => setStep("cart")} 
                  style={{ width: "100%", background: "none", border: "none", textDecoration: "underline", color: "#666", fontSize: "11px", marginTop: "15px", cursor: "pointer", fontFamily: "var(--sans)" }}
                >
                  Return to Cart
                </button>
              </div>
            </div>
          </form>
        )}

        {/* PROCESSING SCREEN */}
        {step === "processing" && (
          <div style={{ textAlign: "center", padding: "100px 0", maxWidth: "600px", margin: "0 auto" }}>
            {/* Spinning indicator */}
            <div className="spinner" style={{
              width: "50px",
              height: "50px",
              border: "3px solid #f3f3f3",
              borderTop: "3px solid var(--black)",
              borderRadius: "50%",
              margin: "0 auto 30px",
              animation: "spin 1s linear infinite"
            }} />
            <h3 style={{ fontFamily: "var(--serif)", fontSize: "20px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "15px" }}>
              Secure Transaction in Progress
            </h3>
            <p style={{ fontFamily: "var(--sans)", fontSize: "13px", color: "#555" }}>
              {paymentMsg}
            </p>
            <p style={{ fontFamily: "var(--sans)", fontSize: "11px", color: "#999", marginTop: "20px" }}>
              Do not reload this page or close your browser tab.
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
            {/* Gold Success Icon */}
            <div style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              border: "2px solid #cf9b1a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 30px",
              color: "#cf9b1a",
              fontSize: "36px",
              fontWeight: "300"
            }}>
              ✓
            </div>
            
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "26px", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "15px" }}>
              Assembly Invoice Settled
            </h2>
            <p style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "#555", marginBottom: "30px", lineHeight: "1.6" }}>
              Thank you for your order, <strong>{confirmedOrder.customerName}</strong>. Your payment reference <strong>{confirmedOrder.paymentReference}</strong> has been registered.
            </p>

            {/* Order Tracking Information Card */}
            <div style={{ backgroundColor: "var(--grey-light)", border: "1px solid #eee", padding: "30px", textAlign: "left", marginBottom: "40px" }}>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "14px", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "15px", borderBottom: "1px solid #ddd", paddingBottom: "10px" }}>
                Order Coordinates
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", fontSize: "12px", fontFamily: "var(--sans)", color: "#666" }}>
                <div>
                  <p style={{ marginBottom: "5px" }}><strong>Order ID:</strong> <span style={{ color: "var(--black)", fontWeight: "600" }}>{confirmedOrder.id}</span></p>
                  <p style={{ marginBottom: "5px" }}><strong>Fitment Vehicle:</strong> {confirmedOrder.vehicleModel}</p>
                  <p><strong>Method:</strong> {confirmedOrder.paymentMethod}</p>
                </div>
                <div>
                  <p style={{ marginBottom: "5px" }}><strong>Delivery Address:</strong></p>
                  <p style={{ lineHeight: "1.4" }}>{confirmedOrder.customerAddress}</p>
                </div>
              </div>
              <div style={{ marginTop: "20px", borderTop: "1px dashed #ddd", paddingTop: "15px", fontSize: "11px", color: "#777", lineHeight: "1.6" }}>
                💡 <strong>How to Track:</strong> Copy the Order ID above and paste it into our <Link href="/orders" style={{ color: "var(--black)", fontWeight: "600", textDecoration: "underline" }}>Order Tracking System</Link> to check its manufacturing progress at the solder floor.
              </div>
            </div>

            <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
              <Link href={`/orders?id=${confirmedOrder.id}`} className="btn" style={{ fontSize: "11px", letterSpacing: "1.5px" }}>
                Track Order Progress
              </Link>
              <Link href="/products" className="btn" style={{ background: "transparent", color: "var(--black)", border: "1px solid var(--black)", fontSize: "11px", letterSpacing: "1.5px" }}>
                Return to Showroom
              </Link>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  )
}
