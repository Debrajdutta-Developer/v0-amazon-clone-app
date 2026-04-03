"use client"

import Link from "next/link"
import { Search, ShoppingCart, MapPin, Menu, User, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useCartStore } from "@/lib/store"
import { useState, useEffect } from "react"

const categories = [
  "All",
  "Electronics",
  "Home & Kitchen",
  "Fashion",
  "Books",
  "Toys & Games",
  "Sports",
  "Beauty",
  "Health",
]

export function Header() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    // Rehydrate the persisted cart store from localStorage on client mount
    useCartStore.persist.rehydrate()

    // Set initial count after rehydration completes
    setCartCount(useCartStore.getState().getTotalItems())

    // Subscribe to future store changes
    const unsubscribe = useCartStore.subscribe((state) => {
      setCartCount(state.getTotalItems())
    })

    return () => unsubscribe()
  }, [])

  return (
    <header className="sticky top-0 z-50">
      {/* Main header */}
      <div className="bg-secondary text-secondary-foreground">
        <div className="mx-auto flex items-center gap-2 px-4 py-2 lg:gap-4">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-1 py-1">
            <span className="text-xl font-bold tracking-tight">ShopZone</span>
          </Link>

          {/* Deliver to */}
          <div className="hidden items-center gap-1 lg:flex">
            <MapPin className="h-4 w-4 text-secondary-foreground/70" />
            <div className="flex flex-col text-xs leading-tight">
              <span className="text-secondary-foreground/70">Deliver to</span>
              <span className="font-bold">New York 10001</span>
            </div>
          </div>

          {/* Search bar */}
          <div className="flex flex-1 items-center">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="hidden h-10 gap-1 rounded-l-md rounded-r-none border-r border-border/30 bg-muted px-3 text-xs text-muted-foreground hover:bg-muted/80 sm:flex"
                >
                  {selectedCategory}
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                {categories.map((cat) => (
                  <DropdownMenuItem
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Input
              type="search"
              placeholder="Search ShopZone"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 flex-1 rounded-none border-0 bg-card text-card-foreground placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0 sm:rounded-l-none"
            />
            <Button
              size="icon"
              className="h-10 w-12 shrink-0 rounded-l-none rounded-r-md bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Search className="h-5 w-5" />
            </Button>
          </div>

          {/* Right side items */}
          <div className="flex items-center gap-1 lg:gap-3">
            {/* Account */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="hidden h-auto flex-col items-start gap-0 p-2 text-secondary-foreground hover:bg-secondary-foreground/10 lg:flex"
                >
                  <span className="text-xs text-secondary-foreground/70">Hello, sign in</span>
                  <span className="flex items-center text-sm font-bold">
                    Account & Lists
                    <ChevronDown className="ml-1 h-3 w-3" />
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  Sign In
                </DropdownMenuItem>
                <DropdownMenuItem>Create Account</DropdownMenuItem>
                <DropdownMenuItem>Your Orders</DropdownMenuItem>
                <DropdownMenuItem>Your Lists</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Returns & Orders */}
            <Button
              variant="ghost"
              className="hidden h-auto flex-col items-start gap-0 p-2 text-secondary-foreground hover:bg-secondary-foreground/10 lg:flex"
            >
              <span className="text-xs text-secondary-foreground/70">Returns</span>
              <span className="text-sm font-bold">& Orders</span>
            </Button>

            {/* Cart */}
            <Link href="/cart">
              <Button
                variant="ghost"
                className="relative flex h-auto items-end gap-1 p-2 text-secondary-foreground hover:bg-secondary-foreground/10"
              >
                <div className="relative">
                  <ShoppingCart className="h-7 w-7" />
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {cartCount}
                  </span>
                </div>
                <span className="hidden text-sm font-bold lg:block">Cart</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Sub navigation */}
      <div className="bg-secondary/90 text-secondary-foreground">
        <div className="mx-auto flex items-center gap-3 overflow-x-auto px-4 py-1 text-sm">
          <Button
            variant="ghost"
            size="sm"
            className="flex shrink-0 items-center gap-1 text-secondary-foreground hover:bg-secondary-foreground/10"
          >
            <Menu className="h-4 w-4" />
            All
          </Button>
          <Link href="#" className="shrink-0 hover:underline">
            {"Today's Deals"}
          </Link>
          <Link href="#" className="shrink-0 hover:underline">
            Customer Service
          </Link>
          <Link href="#" className="shrink-0 hover:underline">
            Registry
          </Link>
          <Link href="#" className="shrink-0 hover:underline">
            Gift Cards
          </Link>
          <Link href="#" className="shrink-0 hover:underline">
            Sell
          </Link>
        </div>
      </div>
    </header>
  )
}
