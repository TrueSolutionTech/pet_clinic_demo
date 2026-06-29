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
      toast.error("Please fill in all required fields (Name, Email, Message).")
      return
    }

    submitInquiry({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: formData.subject || "General Inquiry",
      message: formData.message
    })

    toast.success("Your inquiry has been submitted. A technician will contact you shortly.")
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
      <div className="section-title" style={{ textAlign: "center", marginBottom: "60px" }}>
        <h2 style={{ fontSize: "28px", letterSpacing: "4px" }}>Contact Support</h2>
        <p style={{ fontFamily: "var(--sans)", fontSize: "11px", color: "#777", textTransform: "uppercase", letterSpacing: "1px", marginTop: "10px" }}>
          Inquire about parts, assemblies, or request a custom core build
        </p>
      </div>

      <div style={{ display: "flex", gap: "60px", flexWrap: "wrap", marginBottom: "80px" }}>
        {/* Left Side: Office & Coordinates */}
        <div style={{ flex: "1 1 350px" }}>
          <h3 style={{ fontFamily: "var(--serif)", fontSize: "18px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "30px" }}>
            The Workshop Coordinates
          </h3>
          <p style={{ fontSize: "14px", color: "#555", lineHeight: "2", marginBottom: "40px", fontFamily: "var(--sans)" }}>
            Our master welding and radiator recoring assembly floor is located in Haryana's central industrial freight corridor. Visitors are welcome for dimensions scanning or old core drop-off.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "25px", fontSize: "13px", fontFamily: "var(--sans)", color: "#555" }}>
            <div>
              <strong style={{ display: "block", color: "var(--black)", textTransform: "uppercase", fontSize: "11px", letterSpacing: "1px", marginBottom: "5px" }}>Showroom & Solder Floor</strong>
              <span>{websiteContent.contactAddress}</span>
            </div>
            <div>
              <strong style={{ display: "block", color: "var(--black)", textTransform: "uppercase", fontSize: "11px", letterSpacing: "1px", marginBottom: "5px" }}>Direct Workshop Lines</strong>
              <span>Phone: {websiteContent.contactPhone}</span>
            </div>
            <div>
              <strong style={{ display: "block", color: "var(--black)", textTransform: "uppercase", fontSize: "11px", letterSpacing: "1px", marginBottom: "5px" }}>Electronic Correspondence</strong>
              <span>Email: {websiteContent.contactEmail}</span>
            </div>
            <div>
              <strong style={{ display: "block", color: "var(--black)", textTransform: "uppercase", fontSize: "11px", letterSpacing: "1px", marginBottom: "5px" }}>Operational Hours</strong>
              <span>Monday – Saturday: 09:00 AM – 07:00 PM IST<br />Sunday: Closed</span>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div style={{ flex: "2 1 500px", border: "1px solid #eee", padding: "40px", backgroundColor: "var(--white)" }}>
          <h3 style={{ fontFamily: "var(--serif)", fontSize: "18px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "35px" }}>
            Submit Custom Specification
          </h3>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", flexWrap: "wrap" }}>
              <div>
                <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#777", marginBottom: "8px", fontWeight: "600" }}>Name *</label>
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
                    border: "1px solid #ddd",
                    outline: "none",
                    fontSize: "13px",
                    fontFamily: "var(--sans)"
                  }}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#777", marginBottom: "8px", fontWeight: "600" }}>Email *</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. customer@transport.com"
                  required
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid #ddd",
                    outline: "none",
                    fontSize: "13px",
                    fontFamily: "var(--sans)"
                  }}
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", flexWrap: "wrap" }}>
              <div>
                <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#777", marginBottom: "8px", fontWeight: "600" }}>Contact Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. +91 98765 43210"
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid #ddd",
                    outline: "none",
                    fontSize: "13px",
                    fontFamily: "var(--sans)"
                  }}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#777", marginBottom: "8px", fontWeight: "600" }}>Subject</label>
                <input 
                  type="text" 
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Rebuilding Mahindra 575 core"
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid #ddd",
                    outline: "none",
                    fontSize: "13px",
                    fontFamily: "var(--sans)"
                  }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#777", marginBottom: "8px", fontWeight: "600" }}>Inquiry Message *</label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Detail your engine type, dimensions, or core material questions..."
                rows={5}
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "1px solid #ddd",
                  outline: "none",
                  fontSize: "13px",
                  fontFamily: "var(--sans)",
                  resize: "vertical"
                }}
              />
            </div>

            <button 
              type="submit" 
              className="btn" 
              style={{ width: "100%", padding: "15px", fontSize: "12px", letterSpacing: "2px" }}
            >
              Submit Specification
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
