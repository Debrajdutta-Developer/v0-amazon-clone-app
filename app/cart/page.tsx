"use client"

import Image from "next/image"
import Link from "next/link"
import { Trash2, Minus, Plus, Check, ShoppingCart, ChevronRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { useCartStore, products } from "@/lib/store"
import { ProductCard } from "@/components/product-card"
import { useState, useEffect } from "react"

export default function CartPage() {
  const [mounted, setMounted] = useState(false)
  const { items, removeItem, updateQuantity, clearCart, getTotalPrice } = useCartStore()
  const [selectedItems, setSelectedItems] = useState<string[]>([])

  useEffect(() => {
    useCartStore.persist.rehydrate()
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      setSelectedItems(items.map(i => i.id))
    }
  }, [mounted, items])

  const toggleSelectAll = () => {
    if (selectedItems.length === items.length) {
      setSelectedItems([])
    } else {
      setSelectedItems(items.map(i => i.id))
    }
  }

  const toggleItem = (id: string) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(i => i !== id))
    } else {
      setSelectedItems([...selectedItems, id])
    }
  }

  const selectedTotal = items
    .filter(item => selectedItems.includes(item.id))
    .reduce((total, item) => total + item.price * item.quantity, 0)

  const selectedCount = items
    .filter(item => selectedItems.includes(item.id))
    .reduce((total, item) => total + item.quantity, 0)

  const recommendedProducts = products.slice(0, 6)

  if (!mounted) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 items-center justify-center bg-muted/30">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading cart...</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 py-12">
            <Card className="border-0 shadow-sm">
              <CardContent className="flex flex-col items-center py-16">
                <ShoppingCart className="h-24 w-24 text-muted-foreground/30" />
                <h1 className="mt-6 text-2xl font-bold text-foreground">
                  Your ShopZone Cart is empty
                </h1>
                <p className="mt-2 text-muted-foreground">
                  Shop today&apos;s deals
                </p>
                <Link href="/">
                  <Button className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
                    Continue Shopping
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Recommended Products */}
            <section className="mt-12">
              <h2 className="mb-6 text-xl font-bold text-foreground">
                Recommended for you
              </h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {recommendedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-6">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary hover:underline">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Shopping Cart</span>
          </nav>

          <div className="grid gap-6 lg:grid-cols-[1fr,350px]">
            {/* Cart Items */}
            <div className="space-y-4">
              <Card className="border-0 shadow-sm">
                <CardHeader className="border-b border-border pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-2xl">Shopping Cart</CardTitle>
                    <span className="text-muted-foreground">Price</span>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  {/* Select All */}
                  <div className="flex items-center justify-between border-b border-border px-6 py-3">
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={selectedItems.length === items.length}
                        onCheckedChange={toggleSelectAll}
                      />
                      <span className="text-sm">
                        {selectedItems.length === items.length
                          ? "Deselect all items"
                          : "Select all items"}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-primary hover:text-primary/80"
                      onClick={clearCart}
                    >
                      Delete all items
                    </Button>
                  </div>

                  {/* Cart Items List */}
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 border-b border-border p-6 last:border-0"
                    >
                      <Checkbox
                        checked={selectedItems.includes(item.id)}
                        onCheckedChange={() => toggleItem(item.id)}
                      />
                      <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-lg bg-muted">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-contain p-2"
                        />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <Link
                          href={`/product/${item.id}`}
                          className="font-medium text-foreground hover:text-primary"
                        >
                          {item.name}
                        </Link>
                        {item.inStock ? (
                          <span className="mt-1 text-sm text-green-600">In Stock</span>
                        ) : (
                          <span className="mt-1 text-sm text-destructive">Out of Stock</span>
                        )}
                        {item.prime && (
                          <div className="mt-1 flex items-center gap-1 text-xs">
                            <Check className="h-3 w-3 text-primary" />
                            <span className="font-semibold text-primary">prime</span>
                            <span className="text-muted-foreground">FREE Delivery</span>
                          </div>
                        )}
                        <div className="mt-3 flex items-center gap-4">
                          {/* Quantity Selector */}
                          <div className="flex items-center rounded-lg border border-border bg-muted/50">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 rounded-r-none"
                              onClick={() =>
                                item.quantity > 1
                                  ? updateQuantity(item.id, item.quantity - 1)
                                  : removeItem(item.id)
                              }
                            >
                              {item.quantity === 1 ? (
                                <Trash2 className="h-4 w-4" />
                              ) : (
                                <Minus className="h-4 w-4" />
                              )}
                            </Button>
                            <span className="w-10 text-center text-sm font-medium">
                              {item.quantity}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 rounded-l-none"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                          <Separator orientation="vertical" className="h-4" />
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-auto p-0 text-primary hover:text-primary/80"
                            onClick={() => removeItem(item.id)}
                          >
                            Delete
                          </Button>
                          <Separator orientation="vertical" className="h-4" />
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-auto p-0 text-primary hover:text-primary/80"
                          >
                            Save for later
                          </Button>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-bold text-foreground">
                          ${item.price.toFixed(2)}
                        </span>
                        {item.originalPrice && (
                          <p className="text-sm text-muted-foreground line-through">
                            ${item.originalPrice.toFixed(2)}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Subtotal below cart */}
              <div className="text-right text-lg">
                Subtotal ({selectedCount} {selectedCount === 1 ? "item" : "items"}):{" "}
                <span className="font-bold text-foreground">
                  ${selectedTotal.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <Card className="border-0 shadow-sm">
                <CardContent className="p-6">
                  {/* Free Shipping Message */}
                  {selectedTotal >= 35 && (
                    <div className="mb-4 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                      <Check className="h-5 w-5" />
                      <span>
                        Your order qualifies for <strong>FREE Shipping</strong>
                      </span>
                    </div>
                  )}

                  {selectedTotal < 35 && selectedTotal > 0 && (
                    <div className="mb-4 rounded-lg bg-muted p-3 text-sm text-muted-foreground">
                      Add{" "}
                      <span className="font-medium text-foreground">
                        ${(35 - selectedTotal).toFixed(2)}
                      </span>{" "}
                      of eligible items for FREE Shipping
                    </div>
                  )}

                  <p className="text-lg">
                    Subtotal ({selectedCount} {selectedCount === 1 ? "item" : "items"}):{" "}
                    <span className="font-bold text-foreground">
                      ${selectedTotal.toFixed(2)}
                    </span>
                  </p>

                  <div className="mt-2 flex items-center gap-2">
                    <Checkbox id="gift" />
                    <label htmlFor="gift" className="text-sm text-muted-foreground">
                      This order contains a gift
                    </label>
                  </div>

                  <Link href="/checkout">
                    <Button
                      className="mt-4 w-full bg-primary text-primary-foreground hover:bg-primary/90"
                      size="lg"
                      disabled={selectedCount === 0}
                    >
                      Proceed to Checkout
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Recently Viewed */}
              <Card className="mt-4 border-0 shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Your recently viewed items</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2 overflow-x-auto">
                    {products.slice(0, 4).map((product) => (
                      <Link
                        key={product.id}
                        href={`/product/${product.id}`}
                        className="shrink-0"
                      >
                        <div className="relative h-16 w-16 overflow-hidden rounded-lg bg-muted">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-contain p-1"
                          />
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Customers Also Bought */}
          <section className="mt-12">
            <h2 className="mb-6 text-xl font-bold text-foreground">
              Customers who bought items in your cart also bought
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {recommendedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
