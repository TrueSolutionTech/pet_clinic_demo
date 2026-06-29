"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

export interface Product {
  id: string
  name: string
  price: number
  sku: string
  category: string
  stock: number
  description: string
  image: string
  material: string
  fitment: "Tractor" | "Truck" | "Other"
  modelFit: string
  rows: number
  dimensions: string
  weight: string
  warranty: string
  featured: boolean
}

export interface Category {
  id: string
  name: string
  description: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Order {
  id: string
  customerName: string
  customerEmail: string
  customerPhone: string
  customerAddress: string
  vehicleModel: string
  items: CartItem[]
  subtotal: number
  tax: number
  total: number
  status: "Placed" | "Assembly" | "Testing" | "Shipped" | "Delivered"
  paymentMethod: string
  paymentReference: string
  paymentStatus: "Pending" | "Paid" | "Failed"
  createdAt: string
  trackingNotes: string[]
}

export interface Inquiry {
  id: string
  name: string
  email: string
  phone: string
  subject: string
  message: string
  createdAt: string
  status: "Pending" | "Resolved"
  adminNotes?: string
}

export interface WebsiteContent {
  heroTitle: string
  heroSubtitle: string
  heroDescription: string
  aboutTitle: string
  aboutText: string
  announcement: string
  contactPhone: string
  contactEmail: string
  contactAddress: string
}

interface StoreContextType {
  products: Product[]
  categories: Category[]
  cart: CartItem[]
  orders: Order[]
  inquiries: Inquiry[]
  websiteContent: WebsiteContent
  addProduct: (product: Omit<Product, "id">) => void
  updateProduct: (id: string, product: Partial<Product>) => void
  deleteProduct: (id: string) => void
  addCategory: (category: Omit<Category, "id">) => void
  updateCategory: (id: string, category: Partial<Category>) => void
  deleteCategory: (id: string) => void
  addToCart: (product: Product, quantity: number) => void
  removeFromCart: (productId: string) => void
  updateCartQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  createOrder: (orderData: Omit<Order, "id" | "createdAt" | "status" | "trackingNotes">) => Order
  updateOrderStatus: (id: string, status: Order["status"], trackingNote?: string) => void
  submitInquiry: (inquiry: Omit<Inquiry, "id" | "createdAt" | "status">) => void
  resolveInquiry: (id: string, notes?: string) => void
  updateWebsiteContent: (content: Partial<WebsiteContent>) => void
  isLoaded: boolean
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Mahindra Tractor Heavy-Duty Radiator Assembly",
    price: 280,
    sku: "RAD-MAH-575",
    category: "Tractor Radiators",
    stock: 12,
    description: "Premium heavy-duty copper-brass radiator designed for Mahindra 575 DI and 585 DI tractors. Features flat fin design to minimize dust clogging during intense farming operations.",
    image: "https://cpimg.tistatic.com/07434921/b/4/Mahindra-Arjun-Tractor-Radiator.jpg", // Tractor/farming representation
    material: "Copper-Brass",
    fitment: "Tractor",
    modelFit: "Mahindra 575 DI, 585 DI, 575 XP Plus",
    rows: 3,
    dimensions: "450 x 420 x 48 mm",
    weight: "8.2 kg",
    warranty: "12 Months",
    featured: true
  },
  {
    id: "prod-2",
    name: "John Deere Premium Aluminum-Core Radiator",
    price: 320,
    sku: "RAD-JD-5050",
    category: "Tractor Radiators",
    stock: 8,
    description: "High-efficiency aluminum core radiator with heavy-duty glass-reinforced plastic tanks. Tailored for John Deere 5050D and 5310 tractor models to maximize heat dissipation in tropical climates.",
    image: "https://images.unsplash.com/photo-1595246140625-573b715d11dc?q=80&w=800", // Tractor working in field
    material: "Aluminum Core",
    fitment: "Tractor",
    modelFit: "John Deere 5050D, 5310, 5210 GearPro",
    rows: 3,
    dimensions: "480 x 440 x 40 mm",
    weight: "6.5 kg",
    warranty: "12 Months",
    featured: true
  },
  {
    id: "prod-3",
    name: "Swaraj Tractor Copper-Brass Core Assembly",
    price: 290,
    sku: "RAD-SWA-744",
    category: "Tractor Radiators",
    stock: 15,
    description: "Complete radiator assembly with top and bottom copper tanks, hand-soldered core. Highly durable build designed for Swaraj 744 FE and 855 FE series under heavy load applications.",
    image: "https://rtp.imgix.net/products/213968/224671/NOR211182-1-45870__60921.1719862365.jpg?auto=compress,format&w=608",
    material: "Copper-Brass",
    fitment: "Tractor",
    modelFit: "Swaraj 744 FE, 855 FE, 742 XT",
    rows: 3,
    dimensions: "460 x 430 x 48 mm",
    weight: "8.8 kg",
    warranty: "12 Months",
    featured: false
  },
  {
    id: "prod-4",
    name: "Tata Signa Truck Heavy-Duty Radiator Assembly",
    price: 650,
    sku: "RAD-TATA-SIGNA",
    category: "Truck Radiators",
    stock: 5,
    description: "Heavy-duty 4-row radiator assembly designed for Tata Signa and LPT multi-axle freight trucks. Built with premium reinforced copper fins for maximum mechanical strength and high heat exchange.",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800", // Truck on highway
    material: "Copper-Brass",
    fitment: "Truck",
    modelFit: "Tata Signa 2823, LPT 1613, LPT 2518",
    rows: 4,
    dimensions: "720 x 650 x 56 mm",
    weight: "16.5 kg",
    warranty: "12 Months",
    featured: true
  },
  {
    id: "prod-5",
    name: "Ashok Leyland Cargo Heavy Copper Core",
    price: 580,
    sku: "RAD-AL-DOST",
    category: "Truck Radiators",
    stock: 9,
    description: "4-row copper core radiator assembly for commercial Ashok Leyland truck series. Superior solder-coating ensures rust resistance and long operating life under intense dusty logistics paths.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800", // Warehouse and logistics truck
    material: "Copper-Brass",
    fitment: "Truck",
    modelFit: "Ashok Leyland Dost, U-Truck 2518, Ecomet 1214",
    rows: 4,
    dimensions: "680 x 590 x 56 mm",
    weight: "14.2 kg",
    warranty: "12 Months",
    featured: false
  },
  {
    id: "prod-6",
    name: "BharatBenz Heavy Intercooled Radiator Core",
    price: 890,
    sku: "RAD-BB-1617",
    category: "Truck Radiators",
    stock: 4,
    description: "High-capacity aluminum radiator built for heavy-haulage BharatBenz trucks. Fully brazed aluminum structure with high-strength tanks to handle peak working pressures of intercooled turbo engines.",
    image: "https://images.unsplash.com/photo-1516576880881-14017abe70f6?q=80&w=800", // Engine/machinery close-up
    material: "Aluminum Core",
    fitment: "Truck",
    modelFit: "BharatBenz 1617, 2523, 3528 C",
    rows: 3,
    dimensions: "810 x 680 x 48 mm",
    weight: "12.8 kg",
    warranty: "24 Months",
    featured: true
  },
  {
    id: "prod-7",
    name: "Eicher Pro Series Core Assembly",
    price: 470,
    sku: "RAD-EICH-PRO",
    category: "Truck Radiators",
    stock: 14,
    description: "Engineered 3-row copper radiator assembly for light and medium Eicher Pro trucks. Provides optimized coolant flow design to prevent engine overheating during city logistics stop-and-go driving.",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800",
    material: "Copper-Brass",
    fitment: "Truck",
    modelFit: "Eicher Pro 1049, 2049, 3015",
    rows: 3,
    dimensions: "560 x 510 x 48 mm",
    weight: "9.6 kg",
    warranty: "12 Months",
    featured: false
  },
  {
    id: "prod-8",
    name: "Premium Heavy-Duty Radiator Core - 4 Row",
    price: 190,
    sku: "CORE-UNIV-4R",
    category: "Radiator Cores",
    stock: 25,
    description: "Universal replacement radiator core featuring a 4-row layout. Crafted with pure copper fins and brass header plates. Ideal for re-coring existing agricultural tractor and utility truck radiators.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800", // Metallic detail
    material: "Copper-Brass",
    fitment: "Other",
    modelFit: "Universal Tractor & Truck Recoring (Custom cut available)",
    rows: 4,
    dimensions: "500 x 450 x 56 mm",
    weight: "6.2 kg",
    warranty: "6 Months",
    featured: false
  },
  {
    id: "prod-9",
    name: "High-Performance Anti-Rust Coolant - 5L",
    price: 35,
    sku: "ACC-COOL-5L",
    category: "Cooling Accessories",
    stock: 50,
    description: "Concentrated green engine coolant formulated with corrosion inhibitors. Specifically designed for heavy-duty copper-brass and aluminum radiator assemblies in trucks and tractors. Prevents scale buildup.",
    image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?q=80&w=800", // Garage fluid maintenance
    material: "Chemical Fluid",
    fitment: "Other",
    modelFit: "All Tractors & Trucks",
    rows: 0,
    dimensions: "5 Litre Canister",
    weight: "5.1 kg",
    warranty: "N/A",
    featured: false
  }
]

const DEFAULT_CATEGORIES: Category[] = [
  { id: "cat-1", name: "Tractor Radiators", description: "Bespoke heavy duty copper-brass radiator assemblies for agricultural machinery." },
  { id: "cat-2", name: "Truck Radiators", description: "Commercial transport radiators and intercooler modules for light to heavy trucks." },
  { id: "cat-3", name: "Radiator Cores", description: "Replacement 3-row and 4-row copper core blocks for repairers and rebuilders." },
  { id: "cat-4", name: "Cooling Accessories", description: "Heavy duty coolants, hoses, brackets, and cap replacement spares." }
]

const DEFAULT_ORDERS: Order[] = [
  {
    id: "ORD-94821",
    customerName: "Ramesh Kumar",
    customerEmail: "ramesh@gmail.com",
    customerPhone: "+91 98960 12345",
    customerAddress: "NH-1, Village Taraori, Karnal, Haryana, 132116",
    vehicleModel: "John Deere 5310",
    items: [
      {
        product: DEFAULT_PRODUCTS[1], // John Deere Radiator
        quantity: 1
      }
    ],
    subtotal: 320,
    tax: 25.6,
    total: 345.6,
    status: "Shipped",
    paymentMethod: "Credit Card",
    paymentReference: "TXN-73948210",
    paymentStatus: "Paid",
    createdAt: "2026-06-25T10:30:00.000Z",
    trackingNotes: [
      "Order placed and transaction approved.",
      "Assembly checked and passed pressure test (35 PSI).",
      "Shipped via BlueDart Transport (Consignment No: BD9482710)."
    ]
  },
  {
    id: "ORD-73812",
    customerName: "Gurpreet Singh",
    customerEmail: "gurpreet@singh-transport.com",
    customerPhone: "+91 98123 54321",
    customerAddress: "Transport Nagar, Plot 14, Ludhiana, Punjab, 141003",
    vehicleModel: "Tata LPT 2518 Truck",
    items: [
      {
        product: DEFAULT_PRODUCTS[3], // Tata Signa Truck Radiator
        quantity: 1
      },
      {
        product: DEFAULT_PRODUCTS[8], // Coolant
        quantity: 2
      }
    ],
    subtotal: 720,
    tax: 57.6,
    total: 777.6,
    status: "Assembly",
    paymentMethod: "Bank Transfer",
    paymentReference: "UPI-SINGH2819@paytm",
    paymentStatus: "Paid",
    createdAt: "2026-06-28T14:45:00.000Z",
    trackingNotes: [
      "Order received and payment verified.",
      "Assigned to core solder workshop. Row assembly in progress."
    ]
  },
  {
    id: "ORD-10492",
    customerName: "Amit Sharma",
    customerEmail: "amit@sharmatractors.com",
    customerPhone: "+91 94161 98765",
    customerAddress: "Opposite Grain Market, Rohtak Road, Jind, Haryana, 126102",
    vehicleModel: "Mahindra 575 DI",
    items: [
      {
        product: DEFAULT_PRODUCTS[0], // Mahindra Radiator
        quantity: 1
      }
    ],
    subtotal: 280,
    tax: 22.4,
    total: 302.4,
    status: "Placed",
    paymentMethod: "Cash on Delivery",
    paymentReference: "COD-PENDING",
    paymentStatus: "Pending",
    createdAt: "2026-06-29T11:15:00.000Z",
    trackingNotes: [
      "Order received. Cash on delivery confirmation completed by telephone."
    ]
  }
]

const DEFAULT_INQUIRIES: Inquiry[] = [
  {
    id: "INQ-201",
    name: "Jagat Singh",
    email: "jagat@farmtech.com",
    phone: "+91 99960 99999",
    subject: "Vintage Massey Ferguson 135 Radiator Rebuild",
    message: "Do you have a pre-built radiator for a vintage 1974 Massey Ferguson 135 tractor? If not, can I send my old copper tank and can you reconstruct the 3-row core on it? Let me know the pricing and transit time.",
    createdAt: "2026-06-27T09:00:00.000Z",
    status: "Pending"
  },
  {
    id: "INQ-202",
    name: "Vikram Logistics (Vikram Singh)",
    email: "info@vikramlogistics.in",
    phone: "+91 98888 77777",
    subject: "Bulk Deal for Tata Truck Cores",
    message: "We operate a fleet of 80 Tata LPT 1613 trucks. We perform in-house maintenance. Looking for wholesale dealer price for 4-row copper cores (CORE-UNIV-4R) in batches of 10. Kindly send your wholesale price list.",
    createdAt: "2026-06-28T16:20:00.000Z",
    status: "Resolved",
    adminNotes: "Emailed dealer catalog and bulk price quote (15% discount for 10+ cores) on June 29. Awaiting their response."
  }
]

const DEFAULT_CONTENT: WebsiteContent = {
  heroTitle: "ENGINEERED FOR POWER",
  heroSubtitle: "Premium Tractor & Truck Radiator Assemblies",
  heroDescription: "For over 40 years, Babji Radiator has crafted heavy-duty radiator assemblies and copper-brass cores. Engineered to withstand the harshest agricultural and transport environments.",
  aboutTitle: "THE HERITAGE OF COOLING PRECISION",
  aboutText: "Babji Radiator represents the pinnacle of industrial cooling engineering. Handcrafted by master technicians using superior grade copper, brass, and aluminum, every assembly is subjected to rigorous pressure and thermal stress testing. We don't just build radiators; we secure your engine's reliability under the heavy load of tractors and trucks.",
  announcement: "Free Shipping on Heavy Duty Assembly Orders | 1 Year Unconditional Warranty",
  contactPhone: "+91 98765 43210",
  contactEmail: "sales@babjiradiator.com",
  contactAddress: "Plot 42, Industrial Area, Sector 3, Transport Nagar, Rohtak, Haryana, India"
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS)
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES)
  const [cart, setCart] = useState<CartItem[]>([])
  const [orders, setOrders] = useState<Order[]>(DEFAULT_ORDERS)
  const [inquiries, setInquiries] = useState<Inquiry[]>(DEFAULT_INQUIRIES)
  const [websiteContent, setWebsiteContent] = useState<WebsiteContent>(DEFAULT_CONTENT)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load from LocalStorage
  useEffect(() => {
    try {
      const storedProducts = localStorage.getItem("babji_products")
      const storedCategories = localStorage.getItem("babji_categories")
      const storedCart = localStorage.getItem("babji_cart")
      const storedOrders = localStorage.getItem("babji_orders")
      const storedInquiries = localStorage.getItem("babji_inquiries")
      const storedContent = localStorage.getItem("babji_content")

      if (storedProducts) setProducts(JSON.parse(storedProducts))
      if (storedCategories) setCategories(JSON.parse(storedCategories))
      if (storedCart) setCart(JSON.parse(storedCart))
      if (storedOrders) setOrders(JSON.parse(storedOrders))
      if (storedInquiries) setInquiries(JSON.parse(storedInquiries))
      if (storedContent) setWebsiteContent(JSON.parse(storedContent))
    } catch (e) {
      console.error("Failed to load local storage state:", e)
    } finally {
      setIsLoaded(true)
    }
  }, [])

  // Save changes helper
  const saveState = (key: string, data: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(data))
    } catch (e) {
      console.error(`Failed to save state to ${key}:`, e)
    }
  }

  // Product actions
  const addProduct = (prod: Omit<Product, "id">) => {
    const newProd = { ...prod, id: `prod-${Date.now()}` }
    const updated = [newProd, ...products]
    setProducts(updated)
    saveState("babji_products", updated)
  }

  const updateProduct = (id: string, updatedFields: Partial<Product>) => {
    const updated = products.map(p => p.id === id ? { ...p, ...updatedFields } : p)
    setProducts(updated)
    saveState("babji_products", updated)
  }

  const deleteProduct = (id: string) => {
    const updated = products.filter(p => p.id !== id)
    setProducts(updated)
    saveState("babji_products", updated)
  }

  // Category actions
  const addCategory = (cat: Omit<Category, "id">) => {
    const newCat = { ...cat, id: `cat-${Date.now()}` }
    const updated = [...categories, newCat]
    setCategories(updated)
    saveState("babji_categories", updated)
  }

  const updateCategory = (id: string, updatedFields: Partial<Category>) => {
    const updated = categories.map(c => c.id === id ? { ...c, ...updatedFields } : c)
    setCategories(updated)
    saveState("babji_categories", updated)
  }

  const deleteCategory = (id: string) => {
    const updated = categories.filter(c => c.id !== id)
    setCategories(updated)
    saveState("babji_categories", updated)
  }

  // Cart actions
  const addToCart = (product: Product, quantity: number) => {
    setCart(prev => {
      const existingIdx = prev.findIndex(item => item.product.id === product.id)
      let updated: CartItem[]
      if (existingIdx > -1) {
        updated = prev.map((item, idx) => 
          idx === existingIdx ? { ...item, quantity: item.quantity + quantity } : item
        )
      } else {
        updated = [...prev, { product, quantity }]
      }
      saveState("babji_cart", updated)
      return updated
    })
  }

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const updated = prev.filter(item => item.product.id !== productId)
      saveState("babji_cart", updated)
      return updated
    })
  }

  const updateCartQuantity = (productId: string, quantity: number) => {
    setCart(prev => {
      const updated = prev.map(item => 
        item.product.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
      )
      saveState("babji_cart", updated)
      return updated
    })
  }

  const clearCart = () => {
    setCart([])
    saveState("babji_cart", [])
  }

  // Order actions
  const createOrder = (orderData: Omit<Order, "id" | "createdAt" | "status" | "trackingNotes">): Order => {
    const newOrder: Order = {
      ...orderData,
      id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      createdAt: new Date().toISOString(),
      status: "Placed",
      trackingNotes: ["Order successfully received. Payment registered."]
    }
    const updatedOrders = [newOrder, ...orders]
    setOrders(updatedOrders)
    saveState("babji_orders", updatedOrders)

    // Deduct stock
    const updatedProducts = products.map(p => {
      const cartItem = orderData.items.find(item => item.product.id === p.id)
      if (cartItem) {
        return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) }
      }
      return p
    })
    setProducts(updatedProducts)
    saveState("babji_products", updatedProducts)

    clearCart()
    return newOrder
  }

  const updateOrderStatus = (id: string, status: Order["status"], trackingNote?: string) => {
    const updated = orders.map(o => {
      if (o.id === id) {
        const notes = [...o.trackingNotes]
        if (trackingNote) {
          notes.push(trackingNote)
        } else {
          notes.push(`Order status updated to ${status}.`)
        }
        return { ...o, status, trackingNotes: notes }
      }
      return o
    })
    setOrders(updated)
    saveState("babji_orders", updated)
  }

  // Inquiry actions
  const submitInquiry = (inq: Omit<Inquiry, "id" | "createdAt" | "status">) => {
    const newInq: Inquiry = {
      ...inq,
      id: `INQ-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: new Date().toISOString(),
      status: "Pending"
    }
    const updated = [newInq, ...inquiries]
    setInquiries(updated)
    saveState("babji_inquiries", updated)
  }

  const resolveInquiry = (id: string, notes?: string) => {
    const updated = inquiries.map(i => 
      i.id === id ? { ...i, status: "Resolved" as const, adminNotes: notes } : i
    )
    setInquiries(updated)
    saveState("babji_inquiries", updated)
  }

  // Website content actions
  const updateWebsiteContent = (content: Partial<WebsiteContent>) => {
    const updated = { ...websiteContent, ...content }
    setWebsiteContent(updated)
    saveState("babji_content", updated)
  }

  return (
    <StoreContext.Provider value={{
      products,
      categories,
      cart,
      orders,
      inquiries,
      websiteContent,
      addProduct,
      updateProduct,
      deleteProduct,
      addCategory,
      updateCategory,
      deleteCategory,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      createOrder,
      updateOrderStatus,
      submitInquiry,
      resolveInquiry,
      updateWebsiteContent,
      isLoaded
    }}>
      {children}
    </StoreContext.Provider>
  )
}

export const useStore = () => {
  const context = useContext(StoreContext)
  if (context === undefined) {
    throw new Error("useStore must be used within a StoreProvider")
  }
  return context
}
