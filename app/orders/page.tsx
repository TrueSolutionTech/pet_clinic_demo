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
      "Assembly": 2,
      "Testing": 3,
      "Shipped": 4,
      "Delivered": 5
    }
    return statusMap[status] || 1
  }

  const stepsList = [
    { label: "Placed", desc: "Order Registered" },
    { label: "Assembly", desc: "Solder Workshop" },
    { label: "Testing", desc: "Double Pressure check" },
    { label: "Shipped", desc: "In Transit" },
    { label: "Delivered", desc: "Fulfilled" }
  ]

  if (!isLoaded) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontFamily: "var(--sans)", color: "#777" }}>
        Loading Order Tracker...
      </div>
    )
  }

  return (
    <div className="container" style={{ marginTop: "50px", minHeight: "65vh" }}>
      <div className="section-title" style={{ textAlign: "center", marginBottom: "50px" }}>
        <h2 style={{ fontSize: "28px", letterSpacing: "4px" }}>Order Tracking</h2>
        <p style={{ fontFamily: "var(--sans)", fontSize: "11px", color: "#777", textTransform: "uppercase", letterSpacing: "1px", marginTop: "10px" }}>
          Monitor the real-time assembly and transit status of your radiator orders
        </p>
      </div>

      <div style={{ display: "flex", gap: "50px", flexWrap: "wrap" }}>
        {/* Left Panel: Search & History */}
        <div style={{ flex: "1 1 300px" }}>
          {/* Tracker Search Input */}
          <div style={{ border: "1px solid #eee", padding: "30px", backgroundColor: "var(--white)", marginBottom: "30px" }}>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: "14px", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "20px" }}>
              Enter Tracker ID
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
                  border: "1px solid #ddd",
                  outline: "none",
                  fontSize: "13px",
                  fontFamily: "var(--sans)",
                  marginBottom: "15px"
                }}
              />
              <button type="submit" className="btn" style={{ width: "100%", padding: "12px", fontSize: "11px" }}>
                Search Order
              </button>
            </form>
          </div>

          {/* Past Orders List */}
          <div style={{ border: "1px solid #eee", padding: "30px", backgroundColor: "var(--white)" }}>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: "14px", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "20px", borderBottom: "1px solid #f0f0f0", paddingBottom: "10px" }}>
              Session History
            </h3>
            {orders.length === 0 ? (
              <p style={{ fontSize: "12px", color: "#777", fontFamily: "var(--sans)" }}>No previous orders found.</p>
            ) : (
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "15px" }}>
                {orders.map(order => (
                  <li key={order.id} style={{ fontSize: "12px", fontFamily: "var(--sans)", borderBottom: "1px solid #f9f9f9", paddingBottom: "10px" }}>
                    <button 
                      onClick={() => router.push(`/orders?id=${order.id}`)}
                      style={{
                        background: "none",
                        border: "none",
                        fontWeight: "600",
                        color: activeOrder?.id === order.id ? "#cf9b1a" : "var(--black)",
                        cursor: "pointer",
                        fontSize: "13px",
                        textAlign: "left",
                        padding: 0,
                        display: "block",
                        marginBottom: "4px"
                      }}
                    >
                      {order.id}
                    </button>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "#888" }}>
                      <span>{order.vehicleModel}</span>
                      <span>{order.status}</span>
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
              <div style={{ border: "1px solid #eee", padding: "40px", backgroundColor: "var(--white)" }}>
                {/* Header info */}
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", borderBottom: "1px solid #eee", paddingBottom: "20px", marginBottom: "35px" }}>
                  <div>
                    <h3 style={{ fontFamily: "var(--serif)", fontSize: "18px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "5px" }}>
                      Order Status: <span style={{ color: "#cf9b1a" }}>{activeOrder.status}</span>
                    </h3>
                    <p style={{ fontSize: "11px", color: "#888", fontFamily: "var(--sans)" }}>Placed on: {new Date(activeOrder.createdAt).toLocaleDateString()} | Reference: {activeOrder.paymentReference}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontSize: "16px", fontWeight: "600", fontFamily: "var(--sans)" }}>${activeOrder.total.toLocaleString()}</p>
                    <span style={{ fontSize: "10px", color: "green", border: "1px solid green", padding: "2px 8px", textTransform: "uppercase", display: "inline-block", marginTop: "5px" }}>Paid</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div style={{ marginBottom: "50px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", position: "relative", marginBottom: "15px" }}>
                    {/* Connecting line background */}
                    <div style={{
                      position: "absolute",
                      top: "15px",
                      left: "5%",
                      right: "5%",
                      height: "2px",
                      backgroundColor: "#e0e0e0",
                      zIndex: 1
                    }} />
                    {/* Active line foreground */}
                    <div style={{
                      position: "absolute",
                      top: "15px",
                      left: "5%",
                      width: `${((getStepProgress(activeOrder.status) - 1) / 4) * 90}%`,
                      height: "2px",
                      backgroundColor: "var(--black)",
                      zIndex: 2,
                      transition: "width 0.5s ease"
                    }} />

                    {stepsList.map((step, idx) => {
                      const isCompleted = idx + 1 < getStepProgress(activeOrder.status)
                      const isActive = idx + 1 === getStepProgress(activeOrder.status)
                      
                      return (
                        <div key={idx} style={{ textAlign: "center", zIndex: 3, width: "15%", position: "relative" }}>
                          {/* Dot indicator */}
                          <div style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            border: isCompleted || isActive ? "2px solid var(--black)" : "2px solid #ddd",
                            backgroundColor: isCompleted ? "var(--black)" : isActive ? "#cf9b1a" : "var(--white)",
                            color: isCompleted ? "var(--white)" : isActive ? "var(--white)" : "#aaa",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            margin: "0 auto 10px",
                            fontSize: "12px",
                            fontWeight: "600",
                            transition: "all 0.3s ease"
                          }}>
                            {isCompleted ? "✓" : idx + 1}
                          </div>
                          
                          {/* Labels */}
                          <p style={{
                            fontSize: "11px",
                            fontWeight: isActive ? "600" : "normal",
                            color: isActive || isCompleted ? "var(--black)" : "#999",
                            textTransform: "uppercase",
                            letterSpacing: "0.5px",
                            fontFamily: "var(--sans)",
                            marginBottom: "2px"
                          }}>
                            {step.label}
                          </p>
                          <p style={{ fontSize: "9px", color: "#888", fontFamily: "var(--sans)", lineHeight: "1.2" }}>
                            {step.desc}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Tracking logs */}
                <div style={{ marginBottom: "35px" }}>
                  <h4 style={{ fontFamily: "var(--serif)", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "15px", borderBottom: "1px solid #f0f0f0", paddingBottom: "8px" }}>
                    Chronological Assembly History
                  </h4>
                  <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "15px" }}>
                    {activeOrder.trackingNotes.map((note, idx) => (
                      <li key={idx} style={{ display: "flex", gap: "15px", fontSize: "12px", fontFamily: "var(--sans)" }}>
                        <span style={{ color: "#cf9b1a", fontWeight: "600" }}>●</span>
                        <div style={{ flex: 1 }}>
                          <p style={{ color: "#555", lineHeight: "1.5" }}>{note}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Items Summary Table */}
                <div>
                  <h4 style={{ fontFamily: "var(--serif)", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "15px", borderBottom: "1px solid #f0f0f0", paddingBottom: "8px" }}>
                    Invoiced Assemblies
                  </h4>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", fontFamily: "var(--sans)", textAlign: "left" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid #eee", color: "#777", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                        <th style={{ padding: "8px 0" }}>Radiator Assembly</th>
                        <th style={{ padding: "8px 0", textAlign: "center" }}>Qty</th>
                        <th style={{ padding: "8px 0", textAlign: "right" }}>Unit Price</th>
                        <th style={{ padding: "8px 0", textAlign: "right" }}>Subtotal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeOrder.items.map((item, idx) => (
                        <tr key={idx} style={{ borderBottom: "1px solid #f9f9f9" }}>
                          <td style={{ padding: "10px 0", fontWeight: "500" }}>
                            {item.product.name} (SKU: {item.product.sku})
                          </td>
                          <td style={{ padding: "10px 0", textAlign: "center" }}>{item.quantity}</td>
                          <td style={{ padding: "10px 0", textAlign: "right" }}>${item.product.price.toLocaleString()}</td>
                          <td style={{ padding: "10px 0", textAlign: "right" }}>${(item.product.price * item.quantity).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: "center", border: "1px dashed #ddd", padding: "60px 20px" }}>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "18px", marginBottom: "10px" }}>Order ID &quot;{searchId}&quot; Not Found</h3>
                <p style={{ fontSize: "13px", color: "#666", fontFamily: "var(--sans)" }}>
                  Please check the spelling of your ID. Ensure it matches the format <strong>ORD-XXXXX</strong>.
                </p>
              </div>
            )
          ) : (
            <div style={{ textAlign: "center", border: "1px dashed #ddd", padding: "80px 20px" }}>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "18px", marginBottom: "10px" }}>No Order Selected</h3>
              <p style={{ fontSize: "13px", color: "#666", fontFamily: "var(--sans)" }}>
                Enter an Order ID on the left panel or choose a record from your session history to track.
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
