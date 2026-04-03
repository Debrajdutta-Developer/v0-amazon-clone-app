import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  rating: number
  reviews: number
  category: string
  description: string
  inStock: boolean
  prime?: boolean
}

export interface CartItem extends Product {
  quantity: number
}

interface CartStore {
  items: CartItem[]
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product) => {
        set((state) => {
          const existingItem = state.items.find((item) => item.id === product.id)
          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            }
          }
          return { items: [...state.items, { ...product, quantity: 1 }] }
        })
      },
      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId),
        }))
      },
      updateQuantity: (productId, quantity) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === productId ? { ...item, quantity } : item
          ),
        }))
      },
      clearCart: () => set({ items: [] }),
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },
      getTotalPrice: () => {
        return get().items.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        )
      },
    }),
    {
      name: "cart-storage",
      skipHydration: true,
    }
  )
)

// Sample products data
export const products: Product[] = [
  {
    id: "1",
    name: "Apple AirPods Pro (2nd Generation) Wireless Earbuds",
    price: 189.99,
    originalPrice: 249.99,
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&h=400&fit=crop",
    rating: 4.7,
    reviews: 125847,
    category: "Electronics",
    description: "Active Noise Cancellation, Personalized Spatial Audio, MagSafe Charging Case",
    inStock: true,
    prime: true,
  },
  {
    id: "2",
    name: "Samsung Galaxy S24 Ultra 256GB Smartphone",
    price: 1099.99,
    originalPrice: 1299.99,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop",
    rating: 4.6,
    reviews: 8542,
    category: "Electronics",
    description: "AI-powered camera, S Pen included, Titanium frame, 5000mAh battery",
    inStock: true,
    prime: true,
  },
  {
    id: "3",
    name: "Sony WH-1000XM5 Wireless Noise Canceling Headphones",
    price: 328.00,
    originalPrice: 399.99,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 45632,
    category: "Electronics",
    description: "Industry-leading noise cancellation, 30-hour battery life, crystal-clear calls",
    inStock: true,
    prime: true,
  },
  {
    id: "4",
    name: "Instant Pot Duo 7-in-1 Electric Pressure Cooker",
    price: 79.95,
    originalPrice: 99.99,
    image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop",
    rating: 4.7,
    reviews: 187456,
    category: "Home & Kitchen",
    description: "6 Quart, pressure cooker, slow cooker, rice cooker, steamer, and more",
    inStock: true,
    prime: true,
  },
  {
    id: "5",
    name: "Kindle Paperwhite (16 GB) E-Reader",
    price: 139.99,
    originalPrice: 159.99,
    image: "https://images.unsplash.com/photo-1592434134753-a70baf7979d5?w=400&h=400&fit=crop",
    rating: 4.7,
    reviews: 98754,
    category: "Electronics",
    description: "6.8\" display, adjustable warm light, 10 weeks battery, waterproof",
    inStock: true,
    prime: true,
  },
  {
    id: "6",
    name: "Nike Air Max 270 Running Shoes",
    price: 150.00,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    rating: 4.5,
    reviews: 23456,
    category: "Fashion",
    description: "Lightweight, breathable mesh upper, Max Air unit for cushioning",
    inStock: true,
    prime: true,
  },
  {
    id: "7",
    name: "LEGO Star Wars Millennium Falcon Set",
    price: 169.99,
    originalPrice: 199.99,
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=400&fit=crop",
    rating: 4.9,
    reviews: 12543,
    category: "Toys & Games",
    description: "1351 pieces, ages 9+, includes 7 minifigures, detailed interior",
    inStock: true,
    prime: true,
  },
  {
    id: "8",
    name: "Dyson V15 Detect Cordless Vacuum Cleaner",
    price: 649.99,
    originalPrice: 749.99,
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400&h=400&fit=crop",
    rating: 4.6,
    reviews: 7854,
    category: "Home & Kitchen",
    description: "Laser reveals hidden dust, LCD screen, up to 60 minutes runtime",
    inStock: true,
    prime: true,
  },
  {
    id: "9",
    name: "Apple Watch Series 9 GPS 41mm",
    price: 329.00,
    originalPrice: 399.00,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 34521,
    category: "Electronics",
    description: "Always-On Retina display, S9 chip, health monitoring, fitness tracking",
    inStock: true,
    prime: true,
  },
  {
    id: "10",
    name: "The Psychology of Money - Paperback",
    price: 14.99,
    originalPrice: 19.99,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
    rating: 4.7,
    reviews: 89543,
    category: "Books",
    description: "Timeless lessons on wealth, greed, and happiness by Morgan Housel",
    inStock: true,
    prime: true,
  },
  {
    id: "11",
    name: "Bose QuietComfort Ultra Earbuds",
    price: 249.00,
    originalPrice: 299.00,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop",
    rating: 4.5,
    reviews: 5632,
    category: "Electronics",
    description: "World-class noise cancellation, immersive audio, 6-hour battery",
    inStock: true,
    prime: true,
  },
  {
    id: "12",
    name: "Ninja Foodi 6-in-1 Smart XL Indoor Grill",
    price: 229.99,
    originalPrice: 279.99,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=400&fit=crop",
    rating: 4.6,
    reviews: 15478,
    category: "Home & Kitchen",
    description: "Air fry, bake, roast, broil, dehydrate, smart thermometer",
    inStock: true,
    prime: true,
  },
]

export const categories = [
  { name: "Electronics", icon: "Laptop", count: 15420 },
  { name: "Home & Kitchen", icon: "Home", count: 8754 },
  { name: "Fashion", icon: "Shirt", count: 12365 },
  { name: "Books", icon: "Book", count: 45632 },
  { name: "Toys & Games", icon: "Gamepad", count: 6547 },
  { name: "Sports & Outdoors", icon: "Dumbbell", count: 4521 },
  { name: "Beauty & Personal Care", icon: "Sparkles", count: 9874 },
  { name: "Health & Household", icon: "Heart", count: 7896 },
]
