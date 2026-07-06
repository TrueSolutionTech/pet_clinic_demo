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
  brand: string // replaces fitment
  intendedUse: string // replaces modelFit
  rating: number // replaces rows
  dimensions: string
  weight: string
  warranty: string
  featured: boolean
  gallery?: string[]
  reviews?: { reviewer: string; rating: number; date: string; comment: string }[]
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
  vehicleModel: string // Map to "Sport / Discipline" in UI
  items: CartItem[]
  subtotal: number
  tax: number
  total: number
  status: "Placed" | "Processing" | "Dispatched" | "Out for Delivery" | "Delivered"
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
  wishlist: string[]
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
  toggleWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean
  isLoaded: boolean
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Apex Strike Pro Football (Size 5)",
    price: 2499,
    sku: "FB-STRK-05",
    category: "Football",
    stock: 25,
    description: "Premium thermo-bonded match soccer ball engineered for elite-level play. Features a textured cover for excellent grip and aerodynamic stability. Retains high structural shape under all weather conditions.",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=800",
    material: "Thermo-Bonded Polyurethane",
    brand: "Apex",
    intendedUse: "Professional Match Play",
    rating: 4.8,
    dimensions: "22cm Diameter (Size 5)",
    weight: "430 grams",
    warranty: "12 Months Shape & Stitching Guarantee",
    featured: true,
    gallery: [
      "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=800",
      "https://images.unsplash.com/photo-1543351611-58f69d7c1781?q=80&w=800",
      "https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=800"
    ],
    reviews: [
      { reviewer: "Amit M.", rating: 5, date: "2026-06-15", comment: "Outstanding ball. The trajectory is clean and the textured grip is great even in the rain." },
      { reviewer: "Suresh T.", rating: 4, date: "2026-06-20", comment: "Perfect weight. Feels premium and responsive off the foot." }
    ]
  },
  {
    id: "prod-2",
    name: "Predator Carbon Fiber Shin Guards",
    price: 999,
    sku: "FB-PRD-CSG",
    category: "Football",
    stock: 15,
    description: "Ultra-lightweight and highly protective carbon fiber plates backed by soft, shock-absorbing EVA foam. Anatomically shaped for a secure fit that fits seamlessly under socks without bulk.",
    image: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=800",
    material: "Carbon Fiber Shell & EVA Foam",
    brand: "Predator",
    intendedUse: "Competition & Heavy Training",
    rating: 4.7,
    dimensions: "18cm Height x 9cm Width",
    weight: "90 grams per guard",
    warranty: "6 Months Structural Warranty",
    featured: false,
    gallery: [
      "https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=800"
    ],
    reviews: [
      { reviewer: "Jose R.", rating: 5, date: "2026-05-12", comment: "Literally cannot feel them on my legs, but they protect against hard tackles perfectly." }
    ]
  },
  {
    id: "prod-3",
    name: "Apex Sovereign Grade-1 Willow Cricket Bat",
    price: 14999,
    sku: "CR-SOV-G1",
    category: "Cricket",
    stock: 8,
    description: "Individually selected and handcrafted from premium Grade-1 English Willow. Features massive edges, a mid-to-low sweet spot, and an exquisite feather-light pickup for aggressive boundary hitting.",
    image: "https://images.unsplash.com/photo-1531415080290-bc98545ab3ef?q=80&w=800",
    material: "Grade-1 English Willow",
    brand: "Apex",
    intendedUse: "Professional First-Class Matches",
    rating: 4.9,
    dimensions: "85cm length (Short Handle)",
    weight: "2 lbs 9 oz",
    warranty: "12 Months Handle Warranty",
    featured: true,
    gallery: [
      "https://images.unsplash.com/photo-1531415080290-bc98545ab3ef?q=80&w=800",
      "https://images.unsplash.com/photo-1607962837359-5e7eaf562642?q=80&w=800"
    ],
    reviews: [
      { reviewer: "Rohit S.", rating: 5, date: "2026-06-25", comment: "Simply majestic. The ping off this willow is absolute magic. Very balanced sweet spot." },
      { reviewer: "Virat K.", rating: 5, date: "2026-06-28", comment: "A work of art. Well worth the price for serious batsmen." }
    ]
  },
  {
    id: "prod-4",
    name: "Pulse Flex-Armor Protective Pads",
    price: 2999,
    sku: "CR-FLX-PAD",
    category: "Cricket",
    stock: 12,
    description: "Premium leg guards featuring high-density foam rods, reinforced fiber shield inserts, and a dual-wing design for complete calf protection. Wide padded straps for all-day comfort.",
    image: "https://images.unsplash.com/photo-1607962837359-5e7eaf562642?q=80&w=800",
    material: "Polyurethane, HD Foam, Kevlar Lining",
    brand: "Pulse",
    intendedUse: "Hard-Ball Practice & Club Tournaments",
    rating: 4.5,
    dimensions: "64cm Knee height",
    weight: "1.6 kg per pair",
    warranty: "6 Months Wear & Tear Warranty",
    featured: false,
    gallery: [
      "https://images.unsplash.com/photo-1607962837359-5e7eaf562642?q=80&w=800"
    ],
    reviews: [
      { reviewer: "Nikhil P.", rating: 4, date: "2026-04-18", comment: "Comfortable straps, doesn't shift when running between wickets." }
    ]
  },
  {
    id: "prod-5",
    name: "Solid Cast Iron Hex Dumbbells (20kg Pair)",
    price: 4999,
    sku: "GYM-HEX-20K",
    category: "Gym & Fitness",
    stock: 20,
    description: "Heavy-duty solid cast iron dumbbells with a hexagonal design to prevent rolling. Encased in high-durability rubber coating to protect floors, featuring textured chrome-plated contour handles.",
    image: "https://images.unsplash.com/photo-1586401100295-7a8096fd231a?q=80&w=800",
    material: "Solid Cast Iron & Encased Rubber",
    brand: "Solid",
    intendedUse: "Strength & Resistance Training",
    rating: 4.8,
    dimensions: "32cm Length x 15cm Octagon",
    weight: "20 kg (10kg per Dumbbell)",
    warranty: "Lifetime Structural Warranty",
    featured: true,
    gallery: [
      "https://images.unsplash.com/photo-1586401100295-7a8096fd231a?q=80&w=800",
      "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?q=80&w=800"
    ],
    reviews: [
      { reviewer: "Vikram K.", rating: 5, date: "2026-06-11", comment: "Indestructible. Perfect grips. The rubber coating doesn't smell like other brands." }
    ]
  },
  {
    id: "prod-6",
    name: "Pulse Grip Fitness Gym Gloves",
    price: 799,
    sku: "GYM-GLV-PLG",
    category: "Gym & Fitness",
    stock: 40,
    description: "Form-fitting, breathable weightlifting gloves with built-in wrist support wraps. Features honeycomb silicone palm overlays to maximize grip traction and prevent friction blisters.",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800",
    material: "Breathable Neoprene & Silicone",
    brand: "Pulse",
    intendedUse: "Powerlifting & Cross-Training",
    rating: 4.4,
    dimensions: "Medium / Large Sizes",
    weight: "120 grams per pair",
    warranty: "3 Months Stitching Warranty",
    featured: false,
    gallery: [
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800"
    ],
    reviews: [
      { reviewer: "Rohan D.", rating: 4, date: "2026-05-30", comment: "Very good wrist support, grip holds well on carbon bars." }
    ]
  },
  {
    id: "prod-7",
    name: "Velocity-X Carbon Running Shoes",
    price: 8999,
    sku: "RN-VELX-C",
    category: "Running",
    stock: 14,
    description: "Elite road-racing shoe fitted with an integrated full-length carbon fiber propulsion plate. Ultra-lightweight PEBA foam midsole delivers energy rebound, while the engineered knit mesh keeps your feet cool.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800",
    material: "PEBA Foam & Carbon Fiber Plate",
    brand: "Velocity",
    intendedUse: "Marathon & Road Racing",
    rating: 4.9,
    dimensions: "UK Men's Sizes 6-11",
    weight: "195 grams (Single Shoe)",
    warranty: "1 Year Performance Warranty",
    featured: true,
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=800",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=800"
    ],
    reviews: [
      { reviewer: "Ravi N.", rating: 5, date: "2026-06-19", comment: "Slashed 3 minutes off my half-marathon PB. The spring forward from the plate is incredible." },
      { reviewer: "Meera K.", rating: 5, date: "2026-07-02", comment: "So lightweight yet cushioned. Feels like running on clouds." }
    ]
  },
  {
    id: "prod-8",
    name: "Ultra-Fit Hydration Running Vest",
    price: 3499,
    sku: "RN-HYD-VST",
    category: "Running",
    stock: 18,
    description: "Highly adjustable ergonomic running vest tailored for long trail courses. Equipped with dual front pockets for hydration flasks, zippered key/card slots, and breathable mesh backing.",
    image: "https://images.unsplash.com/photo-1486218119243-13883505764c?q=80&w=800",
    material: "Ripstop Nylon & 3D Breathable Mesh",
    brand: "Ultra-Fit",
    intendedUse: "Trail Runs & Ultra-Marathons",
    rating: 4.6,
    dimensions: "Adjustable (80 - 110cm Chest)",
    weight: "240 grams (Empty)",
    warranty: "1 Year Zipper & Seam Warranty",
    featured: false,
    gallery: [
      "https://images.unsplash.com/photo-1486218119243-13883505764c?q=80&w=800"
    ],
    reviews: [
      { reviewer: "Aditya A.", rating: 4, date: "2026-05-22", comment: "No bouncing even during steep downhill sections. Lots of clever storage pockets." }
    ]
  },
  {
    id: "prod-9",
    name: "Apex Forge Composite Leather Basketball",
    price: 3999,
    sku: "BB-FRG-LTH",
    category: "Basketball",
    stock: 16,
    description: "Official Size 7 basketball crafted with premium microfiber composite leather. Wide pebbled channels provide unmatched fingertip control, designed for peak indoor arena performance.",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800",
    material: "Microfiber Composite Leather",
    brand: "Apex",
    intendedUse: "Indoor Arena Match Play",
    rating: 4.8,
    dimensions: "75cm Circumference (Size 7)",
    weight: "620 grams",
    warranty: "1 Year Shape & Valve Warranty",
    featured: true,
    gallery: [
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800"
    ],
    reviews: [
      { reviewer: "Karan J.", rating: 5, date: "2026-06-12", comment: "Superb bounce consistency. Grip is soft and gives great rotational release." }
    ]
  }
]

const DEFAULT_CATEGORIES: Category[] = [
  { id: "cat-1", name: "Football", description: "Professional soccer balls, protective guards, training gear." },
  { id: "cat-2", name: "Cricket", description: "Grade-1 English Willow bats, protective pads, and accessories." },
  { id: "cat-3", name: "Gym & Fitness", description: "Rubber hex dumbbells, lifting support, power workout gear." },
  { id: "cat-4", name: "Running", description: "Carbon-plated marathon racing shoes and trail hydration gear." },
  { id: "cat-5", name: "Basketball", description: "Elite leather indoor game balls and control accessories." }
]

const DEFAULT_ORDERS: Order[] = [
  {
    id: "ORD-94821",
    customerName: "Ramesh Kumar",
    customerEmail: "ramesh@gmail.com",
    customerPhone: "+91 98123 45678",
    customerAddress: "Flat 42, Block B, HSR Layout, Sector 3, Bengaluru, Karnataka 560102",
    vehicleModel: "Marathon & Road Running",
    items: [
      {
        product: DEFAULT_PRODUCTS[6], // Velocity Shoes
        quantity: 1
      }
    ],
    subtotal: 8999,
    tax: 719.92,
    total: 9718.92,
    status: "Out for Delivery",
    paymentMethod: "Credit Card",
    paymentReference: "TXN-73948210",
    paymentStatus: "Paid",
    createdAt: "2026-06-25T10:30:00.000Z",
    trackingNotes: [
      "Order placed and transaction authorized.",
      "Quality assurance checks passed at Apex Bengaluru Vault.",
      "Dispatched via BlueDart (Awb: APEX948271).",
      "Out for delivery in Bengaluru metro area."
    ]
  },
  {
    id: "ORD-73812",
    customerName: "Gurpreet Singh",
    customerEmail: "gurpreet@eliteathlete.in",
    customerPhone: "+91 98960 12345",
    customerAddress: "House 14, Sector 15, Panchkula, Haryana 134113",
    vehicleModel: "Professional Cricket Competition",
    items: [
      {
        product: DEFAULT_PRODUCTS[2], // Sovereign Cricket Bat
        quantity: 1
      },
      {
        product: DEFAULT_PRODUCTS[3], // Pads
        quantity: 1
      }
    ],
    subtotal: 17998,
    tax: 1439.84,
    total: 19437.84,
    status: "Processing",
    paymentMethod: "UPI / QR Code",
    paymentReference: "UPI-APEXSINGH@paytm",
    paymentStatus: "Paid",
    createdAt: "2026-06-28T14:45:00.000Z",
    trackingNotes: [
      "Order received and premium member discount applied.",
      "Willow grading check completed. Custom oiling & grip fitting in progress on the build floor."
    ]
  }
]

const DEFAULT_INQUIRIES: Inquiry[] = [
  {
    id: "INQ-201",
    name: "Jagat Singh",
    email: "jagat@cricketacademy.in",
    phone: "+91 99960 99999",
    subject: "Custom Willow Profiling",
    message: "I am looking for a customized Grade-1 English Willow bat with a flat face and extremely thick edges (42mm). Can your master batmaker carve this to a weight of 2lb 8oz? Let me know the lead time.",
    createdAt: "2026-06-27T09:00:00.000Z",
    status: "Pending"
  }
]

const DEFAULT_CONTENT: WebsiteContent = {
  heroTitle: "UNLEASH YOUR APEX PERFORMANCE",
  heroSubtitle: "Premium Gear For Elite Athletes",
  heroDescription: "Engineered to push limits. Explore our curated range of professional sports equipment, from Grade-1 English Willow bats to carbon-plated racing shoes and heavy-duty gym armor.",
  aboutTitle: "THE APEX ATHLETICS STANDARD",
  aboutText: "Founded by athletes for athletes, Apex Athletics delivers professional-grade sports equipment designed to maximize power, speed, and endurance. Every piece of equipment in our vault is tested under rigorous competitive stress to ensure it meets our standards of absolute durability and response. We don't just supply gear; we power the pursuit of greatness.",
  announcement: "⚡ FREE SHIPPING ACROSS INDIA ON ORDERS OVER ₹1,500 | 100% SATISFACTION GUARANTEED ⚡",
  contactPhone: "+91 98765 43210",
  contactEmail: "support@apexathletics.in",
  contactAddress: "700 Performance Way, Sector 5, HSR Layout, Bengaluru, Karnataka 560102, India"
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS)
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES)
  const [cart, setCart] = useState<CartItem[]>([])
  const [orders, setOrders] = useState<Order[]>(DEFAULT_ORDERS)
  const [inquiries, setInquiries] = useState<Inquiry[]>(DEFAULT_INQUIRIES)
  const [wishlist, setWishlist] = useState<string[]>([])
  const [websiteContent, setWebsiteContent] = useState<WebsiteContent>(DEFAULT_CONTENT)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load from LocalStorage
  useEffect(() => {
    try {
      const storedProducts = localStorage.getItem("apex_products")
      const storedCategories = localStorage.getItem("apex_categories")
      const storedCart = localStorage.getItem("apex_cart")
      const storedOrders = localStorage.getItem("apex_orders")
      const storedInquiries = localStorage.getItem("apex_inquiries")
      const storedWishlist = localStorage.getItem("apex_wishlist")
      const storedContent = localStorage.getItem("apex_content")

      if (storedProducts) setProducts(JSON.parse(storedProducts))
      if (storedCategories) setCategories(JSON.parse(storedCategories))
      if (storedCart) setCart(JSON.parse(storedCart))
      if (storedOrders) setOrders(JSON.parse(storedOrders))
      if (storedInquiries) setInquiries(JSON.parse(storedInquiries))
      if (storedWishlist) setWishlist(JSON.parse(storedWishlist))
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
    saveState("apex_products", updated)
  }

  const updateProduct = (id: string, updatedFields: Partial<Product>) => {
    const updated = products.map(p => p.id === id ? { ...p, ...updatedFields } : p)
    setProducts(updated)
    saveState("apex_products", updated)
  }

  const deleteProduct = (id: string) => {
    const updated = products.filter(p => p.id !== id)
    setProducts(updated)
    saveState("apex_products", updated)
  }

  // Category actions
  const addCategory = (cat: Omit<Category, "id">) => {
    const newCat = { ...cat, id: `cat-${Date.now()}` }
    const updated = [...categories, newCat]
    setCategories(updated)
    saveState("apex_categories", updated)
  }

  const updateCategory = (id: string, updatedFields: Partial<Category>) => {
    const updated = categories.map(c => c.id === id ? { ...c, ...updatedFields } : c)
    setCategories(updated)
    saveState("apex_categories", updated)
  }

  const deleteCategory = (id: string) => {
    const updated = categories.filter(c => c.id !== id)
    setCategories(updated)
    saveState("apex_categories", updated)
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
      saveState("apex_cart", updated)
      return updated
    })
  }

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const updated = prev.filter(item => item.product.id !== productId)
      saveState("apex_cart", updated)
      return updated
    })
  }

  const updateCartQuantity = (productId: string, quantity: number) => {
    setCart(prev => {
      const updated = prev.map(item => 
        item.product.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
      )
      saveState("apex_cart", updated)
      return updated
    })
  }

  const clearCart = () => {
    setCart([])
    saveState("apex_cart", [])
  }

  // Order actions
  const createOrder = (orderData: Omit<Order, "id" | "createdAt" | "status" | "trackingNotes">): Order => {
    const newOrder: Order = {
      ...orderData,
      id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      createdAt: new Date().toISOString(),
      status: "Placed",
      trackingNotes: ["Order successfully received. Payment registered. Preparing custom gear selection."]
    }
    const updatedOrders = [newOrder, ...orders]
    setOrders(updatedOrders)
    saveState("apex_orders", updatedOrders)

    // Deduct stock
    const updatedProducts = products.map(p => {
      const cartItem = orderData.items.find(item => item.product.id === p.id)
      if (cartItem) {
        return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) }
      }
      return p
    })
    setProducts(updatedProducts)
    saveState("apex_products", updatedProducts)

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
    saveState("apex_orders", updated)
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
    saveState("apex_inquiries", updated)
  }

  const resolveInquiry = (id: string, notes?: string) => {
    const updated = inquiries.map(i => 
      i.id === id ? { ...i, status: "Resolved" as const, adminNotes: notes } : i
    )
    setInquiries(updated)
    saveState("apex_inquiries", updated)
  }

  // Website content actions
  const updateWebsiteContent = (content: Partial<WebsiteContent>) => {
    const updated = { ...websiteContent, ...content }
    setWebsiteContent(updated)
    saveState("apex_content", updated)
  }

  // Wishlist actions
  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      const updated = prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
      saveState("apex_wishlist", updated)
      return updated
    })
  }

  const isInWishlist = (productId: string) => {
    return wishlist.includes(productId)
  }

  return (
    <StoreContext.Provider value={{
      products,
      categories,
      cart,
      orders,
      inquiries,
      wishlist,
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
      toggleWishlist,
      isInWishlist,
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
