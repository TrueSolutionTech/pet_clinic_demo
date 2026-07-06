"use client"

import React, { useState, useEffect, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { useStore, Order } from "@/lib/store-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"

function OrdersContent() {
  const { orders, isLoaded } = useStore()
  const searchParams = useSearchParams()
  const router = useRouter()
  
  const [searchId, setSearchId] = useState("")
  const [activeOrder, setActiveOrder] = useState<Order | null>(null)
  const [searched, setSearched] = useState(false)

  // Sync with search param `id`
  useEffect(() => {
    const idParam = searchParams.get("id")
    if (idParam) {
      setSearchId(idParam)
      const found = orders.find(o => o.id.toLowerCase() === idParam.toLowerCase())
      setActiveOrder(found || null)
      setSearched(true)
    }
  }, [searchParams, orders])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchId.trim()) {
      router.push(`/orders?id=${encodeURIComponent(searchId.trim())}`)
    } else {
      setActiveOrder(null)
      setSearched(false)
    }
  }

  // Visual helper for progress bar
  const getStepProgress = (status: Order["status"]) => {
    const statusMap = {
      "Placed": 1,
      "Processing": 2,
      "Dispatched": 3,
      "Out for Delivery": 4,
      "Delivered": 5
    }
    return statusMap[status] || 1
  }

  const stepsList = [
    { label: "Placed", desc: "Order Registered" },
    { label: "Processing", desc: "Vault Custom Assembly" },
    { label: "Dispatched", desc: "Left Hub Vault" },
    { label: "Out for Delivery", desc: "Local Carrier Dispatch" },
    { label: "Delivered", desc: "Fulfilled & Signed" }
  ]

  if (!isLoaded) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontFamily: "var(--sans)", color: "#777" }}>
        Loading Account Dashboard...
      </div>
    )
  }

  return (
    <div className="container" style={{ marginTop: "30px", minHeight: "65vh" }}>
      {/* Title */}
      <div className="section-title">
        <h2>Athlete Dashboard</h2>
        <p style={{ fontFamily: "var(--sans)", fontSize: "11px", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "1.5px", marginTop: "10px" }}>
          Manage your athlete profile, loyalty rewards, and track shipping of your orders
        </p>
      </div>

      <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
        
        {/* Left Columns: Profile details & list selector */}
        <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "25px" }}>
          
          {/* Athlete Profile details */}
          <div style={{ border: "1px solid var(--border)", padding: "24px", backgroundColor: "var(--card)", borderRadius: "8px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "20px" }}>
              {/* Profile image placeholder initials */}
              <div style={{
                width: "50px",
                height: "50px",
                borderRadius: "50%",
                backgroundColor: "var(--primary)",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--display)",
                fontWeight: "900",
                fontSize: "18px"
              }}>
                GS
              </div>
              <div>
                <h3 style={{ fontSize: "16px", color: "var(--foreground)", marginBottom: "3px" }}>Gurpreet Singh</h3>
                <span style={{
                  fontSize: "9px",
                  fontWeight: "800",
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-foreground)",
                  padding: "2px 8px",
                  borderRadius: "2px",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  fontFamily: "var(--sans)"
                }}>
                  APEX ELITE MEMBER
                </span>
              </div>
            </div>
            
            {/* Account Specs */}
            <div style={{ fontSize: "12px", fontFamily: "var(--sans)", color: "var(--muted-foreground)", display: "flex", flexDirection: "column", gap: "10px", borderTop: "1px solid var(--border)", paddingTop: "15px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Lifetime Points:</span>
                <strong style={{ color: "var(--foreground)" }}>2,450 pts</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Athletic Focus:</span>
                <strong style={{ color: "var(--foreground)" }}>Cricket & Road Runs</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Member Since:</span>
                <strong style={{ color: "var(--foreground)" }}>May 2025</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Email Contact:</span>
                <strong style={{ color: "var(--foreground)" }}>gurpreet@elite.com</strong>
              </div>
            </div>
          </div>

          {/* Search box input */}
          <div style={{ border: "1px solid var(--border)", padding: "24px", backgroundColor: "var(--card)", borderRadius: "8px" }}>
            <h3 style={{ fontSize: "14px", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "15px", fontStyle: "italic", color: "var(--foreground)" }}>
              Search Order ID
            </h3>
            <form onSubmit={handleSearchSubmit}>
              <input 
                type="text" 
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="e.g. ORD-94821" 
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "1px solid var(--border)",
                  borderRadius: "4px",
                  outline: "none",
                  fontSize: "13px",
                  fontFamily: "var(--sans)",
                  backgroundColor: "var(--background)",
                  color: "var(--foreground)",
                  marginBottom: "15px",
                  minHeight: "44px"
                }}
              />
              <button type="submit" className="btn" style={{ width: "100%", padding: "12px 0", fontSize: "11px" }}>
                Track Package
              </button>
            </form>
          </div>

          {/* Past Orders List */}
          <div style={{ border: "1px solid var(--border)", padding: "24px", backgroundColor: "var(--card)", borderRadius: "8px" }}>
            <h3 style={{ fontSize: "14px", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "20px", borderBottom: "1px solid var(--border)", paddingBottom: "10px", color: "var(--foreground)", fontStyle: "italic" }}>
              Order History
            </h3>
            {orders.length === 0 ? (
              <p style={{ fontSize: "12px", color: "var(--muted-foreground)", fontFamily: "var(--sans)" }}>No previous orders logged.</p>
            ) : (
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "15px" }}>
                {orders.map(order => (
                  <li key={order.id} style={{ fontSize: "12px", fontFamily: "var(--sans)", borderBottom: "1px solid var(--border)", paddingBottom: "10px" }}>
                    <button 
                      onClick={() => router.push(`/orders?id=${order.id}`)}
                      style={{
                        background: "none",
                        border: "none",
                        fontWeight: "800",
                        color: activeOrder?.id === order.id ? "var(--primary)" : "var(--foreground)",
                        cursor: "pointer",
                        fontSize: "13px",
                        textAlign: "left",
                        padding: 0,
                        display: "block",
                        marginBottom: "4px",
                        fontFamily: "var(--display)"
                      }}
                    >
                      {order.id}
                    </button>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "var(--muted-foreground)" }}>
                      <span>{order.vehicleModel}</span>
                      <span style={{ fontWeight: "600", color: order.status === "Delivered" ? "green" : "var(--primary)" }}>{order.status}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Right Panel: Progress Details */}
        <div style={{ flex: "2 1 500px" }}>
          {searched ? (
            activeOrder ? (
              <div style={{ border: "1px solid var(--border)", padding: "30px 24px", backgroundColor: "var(--card)", borderRadius: "8px" }}>
                {/* Header info */}
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", borderBottom: "1px solid var(--border)", paddingBottom: "20px", marginBottom: "35px", gap: "15px" }}>
                  <div>
                    <h3 style={{ fontSize: "18px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "5px", color: "var(--foreground)" }}>
                      Track Status: <span style={{ color: "var(--primary)" }}>{activeOrder.status}</span>
                    </h3>
                    <p style={{ fontSize: "11px", color: "var(--muted-foreground)", fontFamily: "var(--sans)", fontWeight: "500" }}>Ordered on: {new Date(activeOrder.createdAt).toLocaleDateString()} | Auth Ref: {activeOrder.paymentReference}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontSize: "18px", fontWeight: "800", fontFamily: "var(--display)", color: "var(--foreground)" }}>₹{activeOrder.total.toLocaleString()}</p>
                    <span style={{ fontSize: "9px", color: "var(--accent)", border: "1px solid var(--accent)", padding: "3px 8px", textTransform: "uppercase", display: "inline-block", marginTop: "5px", fontWeight: "700", borderRadius: "2px" }}>Paid</span>
                  </div>
                </div>

                {/* Horizontal Timeline (Desktop Only) */}
                <div className="desktop-only-timeline" style={{ marginBottom: "50px", overflowX: "auto" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", position: "relative", marginBottom: "15px", minWidth: "500px" }}>
                    <div style={{
                      position: "absolute",
                      top: "15px",
                      left: "5%",
                      right: "5%",
                      height: "2px",
                      backgroundColor: "var(--border)",
                      zIndex: 1
                    }} />
                    <div style={{
                      position: "absolute",
                      top: "15px",
                      left: "5%",
                      width: `${((getStepProgress(activeOrder.status) - 1) / 4) * 90}%`,
                      height: "2px",
                      backgroundColor: "var(--primary)",
                      zIndex: 2,
                      transition: "width 0.5s ease"
                    }} />

                    {stepsList.map((step, idx) => {
                      const isCompleted = idx + 1 < getStepProgress(activeOrder.status)
                      const isActive = idx + 1 === getStepProgress(activeOrder.status)
                      
                      return (
                        <div key={idx} style={{ textAlign: "center", zIndex: 3, width: "15%", position: "relative" }}>
                          <div style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            border: isCompleted || isActive ? "2px solid var(--primary)" : "2px solid var(--border)",
                            backgroundColor: isCompleted ? "var(--primary)" : isActive ? "var(--accent)" : "var(--card)",
                            color: isCompleted ? "#ffffff" : isActive ? "var(--accent-foreground)" : "var(--muted-foreground)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            margin: "0 auto 10px",
                            fontSize: "11px",
                            fontWeight: "800",
                            transition: "all 0.3s ease"
                          }}>
                            {isCompleted ? "✓" : idx + 1}
                          </div>
                          
                          <p style={{
                            fontSize: "10px",
                            fontWeight: "800",
                            color: isActive || isCompleted ? "var(--foreground)" : "var(--muted-foreground)",
                            textTransform: "uppercase",
                            letterSpacing: "0.5px",
                            fontFamily: "var(--display)",
                            marginBottom: "2px"
                          }}>
                            {step.label}
                          </p>
                          <p style={{ fontSize: "9px", color: "var(--muted-foreground)", fontFamily: "var(--sans)", lineHeight: "1.2" }}>
                            {step.desc}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Vertical Timeline (Mobile Only) */}
                <div className="mobile-only-timeline" style={{ marginBottom: "40px" }}>
                  <div className="orders-timeline-vertical">
                    {/* Active vertical line path height updated dynamically */}
                    <div className="orders-timeline-vertical-active" style={{ 
                      height: `${((getStepProgress(activeOrder.status) - 1) / 4) * 88}%`,
                      maxHeight: "95%"
                    }} />
                    
                    {stepsList.map((step, idx) => {
                      const isCompleted = idx + 1 < getStepProgress(activeOrder.status)
                      const isActive = idx + 1 === getStepProgress(activeOrder.status)
                      
                      return (
                        <div key={idx} className="orders-timeline-step-vertical">
                          <div className={`orders-timeline-step-vertical-dot ${isCompleted ? "completed" : ""} ${isActive ? "active" : ""}`}>
                            {isCompleted ? "✓" : idx + 1}
                          </div>
                          <div>
                            <p style={{
                              fontSize: "12px",
                              fontWeight: "800",
                              color: isActive || isCompleted ? "var(--foreground)" : "var(--muted-foreground)",
                              textTransform: "uppercase",
                              letterSpacing: "0.5px",
                              fontFamily: "var(--display)",
                              marginBottom: "2px"
                            }}>
                              {step.label}
                            </p>
                            <p style={{ fontSize: "11px", color: "var(--muted-foreground)", fontFamily: "var(--sans)", lineHeight: "1.2" }}>
                              {step.desc}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Tracking logs */}
                <div style={{ marginBottom: "35px" }}>
                  <h4 style={{ fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "15px", borderBottom: "1px solid var(--border)", paddingBottom: "8px", color: "var(--foreground)", fontStyle: "italic" }}>
                    Transit logs history
                  </h4>
                  <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "15px" }}>
                    {activeOrder.trackingNotes.map((note, idx) => (
                      <li key={idx} style={{ display: "flex", gap: "15px", fontSize: "12px", fontFamily: "var(--sans)" }}>
                        <span style={{ color: "var(--primary)", fontWeight: "800" }}>●</span>
                        <div style={{ flex: 1 }}>
                          <p style={{ color: "var(--muted-foreground)", lineHeight: "1.5" }}>{note}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Items Summary Table */}
                <div>
                  <h4 style={{ fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "15px", borderBottom: "1px solid var(--border)", paddingBottom: "8px", color: "var(--foreground)", fontStyle: "italic" }}>
                    Invoiced Gear Summary
                  </h4>
                  <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", minWidth: "450px", borderCollapse: "collapse", fontSize: "12px", fontFamily: "var(--sans)", textAlign: "left" }}>
                      <thead>
                        <tr style={{ borderBottom: "1px solid var(--border)", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                          <th style={{ padding: "8px 0" }}>Apex Equipment Item</th>
                          <th style={{ padding: "8px 0", textAlign: "center" }}>Qty</th>
                          <th style={{ padding: "8px 0", textAlign: "right" }}>Unit Price</th>
                          <th style={{ padding: "8px 0", textAlign: "right" }}>Subtotal</th>
                        </tr>
                      </thead>
                      <tbody>
                        {activeOrder.items.map((item, idx) => (
                          <tr key={idx} style={{ borderBottom: "1px solid var(--border)" }}>
                            <td style={{ padding: "12px 0", fontWeight: "600", color: "var(--foreground)" }}>
                              {item.product.name} (SKU: {item.product.sku})
                            </td>
                            <td style={{ padding: "12px 0", textAlign: "center", color: "var(--foreground)" }}>{item.quantity}</td>
                            <td style={{ padding: "12px 0", textAlign: "right", color: "var(--foreground)" }}>₹{item.product.price.toLocaleString()}</td>
                            <td style={{ padding: "12px 0", textAlign: "right", color: "var(--foreground)", fontWeight: "700" }}>₹{(item.product.price * item.quantity).toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: "center", border: "2px dashed var(--border)", padding: "60px 20px", borderRadius: "8px" }}>
                <h3 style={{ fontSize: "18px", marginBottom: "10px", color: "var(--foreground)" }}>Order ID &quot;{searchId}&quot; Not Found</h3>
                <p style={{ fontSize: "13px", color: "var(--muted-foreground)", fontFamily: "var(--sans)" }}>
                  Please check your reference code spelling. Ensure it matches the format <strong>ORD-XXXXX</strong>.
                </p>
              </div>
            )
          ) : (
            <div style={{ textAlign: "center", border: "2px dashed var(--border)", padding: "80px 20px", borderRadius: "8px" }}>
              <h3 style={{ fontSize: "18px", marginBottom: "10px", color: "var(--foreground)", fontStyle: "italic" }}>No Order Selected</h3>
              <p style={{ fontSize: "13px", color: "var(--muted-foreground)", fontFamily: "var(--sans)" }}>
                Submit a Tracker ID on the left panel or click a recent record from your order history above.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function OrdersPage() {
  return (
    <>
      <Header />
      <Suspense fallback={
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontFamily: "var(--sans)", color: "#777" }}>
          Loading order tracking...
        </div>
      }>
        <OrdersContent />
      </Suspense>
      <Footer />
    </>
  )
}
