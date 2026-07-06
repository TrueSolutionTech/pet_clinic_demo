"use client"

import React, { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useStore } from "@/lib/store-context"
import { toast } from "sonner"

function ContactContent() {
  const { websiteContent, submitInquiry, isLoaded } = useStore()
  const searchParams = useSearchParams()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  })

  useEffect(() => {
    const subjectParam = searchParams.get("subject")
    const messageParam = searchParams.get("message")

    if (subjectParam || messageParam) {
      setFormData(prev => ({
        ...prev,
        subject: subjectParam || "",
        message: messageParam || ""
      }))
    }
  }, [searchParams])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please enter all required fields (Name, Email, Message).")
      return
    }

    submitInquiry({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: formData.subject || "General Sports Inquiry",
      message: formData.message
    })

    toast.success("Inquiry submitted! An Apex technician will review your specifications shortly.")
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    })
  }

  if (!isLoaded) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontFamily: "var(--sans)", color: "#777" }}>
        Loading Contact Page...
      </div>
    )
  }

  return (
    <div className="container" style={{ marginTop: "50px", minHeight: "60vh" }}>
      {/* Page Header */}
      <div className="section-title">
        <h2>Direct Support</h2>
        <p style={{ fontFamily: "var(--sans)", fontSize: "11px", color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "1.5px", marginTop: "10px" }}>
          Inquire about inventory, request custom team templates, or verify equipment sizing
        </p>
      </div>

      <div style={{ display: "flex", gap: "60px", flexWrap: "wrap", marginBottom: "80px" }}>
        
        {/* Left Side: Coordinates Info */}
        <div style={{ flex: "1 1 350px" }}>
          <h3 style={{ fontSize: "18px", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "30px", fontStyle: "italic", color: "var(--foreground)" }}>
            The Vault Coordinates
          </h3>
          <p style={{ fontSize: "14px", color: "var(--muted-foreground)", lineHeight: "1.8", marginBottom: "40px", fontFamily: "var(--sans)" }}>
            Our Boston fitting vault and customization workshop handles team scans, bat handle bindings, and shoe tread customization. Feel free to contact our technicians directly regarding specialized specs.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "25px", fontSize: "13px", fontFamily: "var(--sans)", color: "var(--muted-foreground)" }}>
            <div>
              <strong style={{ display: "block", color: "var(--foreground)", textTransform: "uppercase", fontSize: "10px", letterSpacing: "1px", marginBottom: "5px" }}>HQ Workshop & Showroom</strong>
              <span>{websiteContent.contactAddress}</span>
            </div>
            <div>
              <strong style={{ display: "block", color: "var(--foreground)", textTransform: "uppercase", fontSize: "10px", letterSpacing: "1px", marginBottom: "5px" }}>Direct Helpline Desk</strong>
              <span>Phone: {websiteContent.contactPhone}</span>
            </div>
            <div>
              <strong style={{ display: "block", color: "var(--foreground)", textTransform: "uppercase", fontSize: "10px", letterSpacing: "1px", marginBottom: "5px" }}>Secure Helpdesk Mailbox</strong>
              <span>Email: {websiteContent.contactEmail}</span>
            </div>
            <div>
              <strong style={{ display: "block", color: "var(--foreground)", textTransform: "uppercase", fontSize: "10px", letterSpacing: "1px", marginBottom: "5px" }}>Operational Shifts</strong>
              <span>Monday – Saturday: 08:30 AM – 06:30 PM EST<br />Sunday: Closed</span>
            </div>
          </div>
        </div>

        {/* Right Side: Contact Submit Form */}
        <div style={{ flex: "2 1 500px", border: "1px solid var(--border)", padding: "40px", backgroundColor: "var(--card)", borderRadius: "8px" }}>
          <h3 style={{ fontSize: "18px", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "35px", fontStyle: "italic", color: "var(--foreground)" }}>
            Submit Gear Specifications
          </h3>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", flexWrap: "wrap" }}>
              <div>
                <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Name *</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Gurpreet Singh"
                  required
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid var(--border)",
                    borderRadius: "4px",
                    outline: "none",
                    fontSize: "13px",
                    fontFamily: "var(--sans)",
                    backgroundColor: "var(--background)",
                    color: "var(--foreground)"
                  }}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Email *</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. customer@academy.com"
                  required
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid var(--border)",
                    borderRadius: "4px",
                    outline: "none",
                    fontSize: "13px",
                    fontFamily: "var(--sans)",
                    backgroundColor: "var(--background)",
                    color: "var(--foreground)"
                  }}
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", flexWrap: "wrap" }}>
              <div>
                <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Contact Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. +1 (555) 019-9482"
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid var(--border)",
                    borderRadius: "4px",
                    outline: "none",
                    fontSize: "13px",
                    fontFamily: "var(--sans)",
                    backgroundColor: "var(--background)",
                    color: "var(--foreground)"
                  }}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Subject</label>
                <input 
                  type="text" 
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Custom Willow Carving"
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid var(--border)",
                    borderRadius: "4px",
                    outline: "none",
                    fontSize: "13px",
                    fontFamily: "var(--sans)",
                    backgroundColor: "var(--background)",
                    color: "var(--foreground)"
                  }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "10px", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--muted-foreground)", marginBottom: "8px", fontWeight: "700" }}>Inquiry Message *</label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your sizing questions, custom adjustments, or bulk delivery locations..."
                rows={5}
                required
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
                  resize: "vertical"
                }}
              />
            </div>

            <button 
              type="submit" 
              className="btn" 
              style={{ width: "100%", padding: "15px 0", fontSize: "12px", letterSpacing: "2px" }}
            >
              Submit Specifications
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <Suspense fallback={
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontFamily: "var(--sans)", color: "#777" }}>
          Loading contact form...
        </div>
      }>
        <ContactContent />
      </Suspense>
      <Footer />
    </>
  )
}
