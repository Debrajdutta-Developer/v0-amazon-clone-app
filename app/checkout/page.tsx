"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Lock, CreditCard, Truck, Check, MapPin } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { useCartStore } from "@/lib/store"

export default function CheckoutPage() {
  const { items, getTotalPrice, clearCart } = useCartStore()
  const [step, setStep] = useState(1)
  const [shippingMethod, setShippingMethod] = useState("standard")
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [orderPlaced, setOrderPlaced] = useState(false)

  const subtotal = getTotalPrice()
  const shipping = shippingMethod === "express" ? 9.99 : shippingMethod === "standard" ? 4.99 : 0
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const itemCount = items.reduce((total, item) => total + item.quantity, 0)

  const handlePlaceOrder = () => {
    setOrderPlaced(true)
    clearCart()
  }

  if (orderPlaced) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 bg-muted/30">
          <div className="mx-auto max-w-3xl px-4 py-16">
            <Card className="border-0 shadow-sm">
              <CardContent className="flex flex-col items-center py-16">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                  <Check className="h-10 w-10 text-green-600" />
                </div>
                <h1 className="mt-6 text-2xl font-bold text-foreground">
                  Order Placed Successfully!
                </h1>
                <p className="mt-2 text-center text-muted-foreground">
                  Thank you for your purchase. Your order confirmation has been sent to your email.
                </p>
                <p className="mt-4 text-lg font-medium text-foreground">
                  Order #SZ-{Math.random().toString(36).substr(2, 9).toUpperCase()}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Estimated delivery: 3-5 business days
                </p>
                <div className="mt-8 flex gap-4">
                  <Link href="/">
                    <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                      Continue Shopping
                    </Button>
                  </Link>
                  <Button variant="outline">Track Order</Button>
                </div>
              </CardContent>
            </Card>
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
          <div className="mx-auto max-w-3xl px-4 py-16">
            <Card className="border-0 shadow-sm">
              <CardContent className="flex flex-col items-center py-16">
                <h1 className="text-2xl font-bold text-foreground">Your cart is empty</h1>
                <p className="mt-2 text-muted-foreground">
                  Add some items to your cart to checkout
                </p>
                <Link href="/">
                  <Button className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
                    Continue Shopping
                  </Button>
                </Link>
              </CardContent>
            </Card>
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
            <Link href="/cart" className="hover:text-primary hover:underline">
              Cart
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Checkout</span>
          </nav>

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-center gap-4">
              {[
                { num: 1, label: "Shipping" },
                { num: 2, label: "Payment" },
                { num: 3, label: "Review" },
              ].map((s, index) => (
                <div key={s.num} className="flex items-center gap-4">
                  <button
                    onClick={() => setStep(s.num)}
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                      step >= s.num
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {step > s.num ? <Check className="h-5 w-5" /> : s.num}
                  </button>
                  <span
                    className={`hidden text-sm font-medium sm:block ${
                      step >= s.num ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {s.label}
                  </span>
                  {index < 2 && (
                    <div
                      className={`h-0.5 w-12 sm:w-24 ${
                        step > s.num ? "bg-primary" : "bg-muted"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr,400px]">
            {/* Main Content */}
            <div className="space-y-6">
              {/* Step 1: Shipping Address */}
              {step === 1 && (
                <Card className="border-0 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      Shipping Address
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" placeholder="John" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" placeholder="Doe" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Street Address</Label>
                      <Input id="address" placeholder="123 Main Street" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address2">Apartment, suite, etc. (optional)</Label>
                      <Input id="address2" placeholder="Apt 4B" />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input id="city" placeholder="New York" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="state">State</Label>
                        <Input id="state" placeholder="NY" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="zip">ZIP Code</Label>
                        <Input id="zip" placeholder="10001" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" placeholder="(555) 123-4567" />
                    </div>

                    <Separator className="my-6" />

                    <div className="space-y-4">
                      <h3 className="font-semibold text-foreground">Shipping Method</h3>
                      <RadioGroup value={shippingMethod} onValueChange={setShippingMethod}>
                        <div className="flex items-center justify-between rounded-lg border border-border p-4 hover:bg-muted/50">
                          <div className="flex items-center gap-3">
                            <RadioGroupItem value="free" id="free" />
                            <Label htmlFor="free" className="cursor-pointer">
                              <span className="font-medium">Free Shipping</span>
                              <p className="text-sm text-muted-foreground">
                                7-10 business days
                              </p>
                            </Label>
                          </div>
                          <span className="font-medium">FREE</span>
                        </div>
                        <div className="flex items-center justify-between rounded-lg border border-border p-4 hover:bg-muted/50">
                          <div className="flex items-center gap-3">
                            <RadioGroupItem value="standard" id="standard" />
                            <Label htmlFor="standard" className="cursor-pointer">
                              <span className="font-medium">Standard Shipping</span>
                              <p className="text-sm text-muted-foreground">
                                3-5 business days
                              </p>
                            </Label>
                          </div>
                          <span className="font-medium">$4.99</span>
                        </div>
                        <div className="flex items-center justify-between rounded-lg border border-border p-4 hover:bg-muted/50">
                          <div className="flex items-center gap-3">
                            <RadioGroupItem value="express" id="express" />
                            <Label htmlFor="express" className="cursor-pointer">
                              <span className="font-medium">Express Shipping</span>
                              <p className="text-sm text-muted-foreground">
                                1-2 business days
                              </p>
                            </Label>
                          </div>
                          <span className="font-medium">$9.99</span>
                        </div>
                      </RadioGroup>
                    </div>

                    <Button
                      className="mt-6 w-full bg-primary text-primary-foreground hover:bg-primary/90"
                      size="lg"
                      onClick={() => setStep(2)}
                    >
                      Continue to Payment
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <Card className="border-0 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="h-5 w-5" />
                      Payment Method
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                      <div className="flex items-center gap-3 rounded-lg border border-border p-4 hover:bg-muted/50">
                        <RadioGroupItem value="card" id="card" />
                        <Label htmlFor="card" className="flex cursor-pointer items-center gap-2">
                          <CreditCard className="h-5 w-5" />
                          Credit or Debit Card
                        </Label>
                      </div>
                    </RadioGroup>

                    {paymentMethod === "card" && (
                      <div className="mt-6 space-y-4 rounded-lg border border-border p-4">
                        <div className="space-y-2">
                          <Label htmlFor="cardNumber">Card Number</Label>
                          <Input
                            id="cardNumber"
                            placeholder="1234 5678 9012 3456"
                            maxLength={19}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cardName">Name on Card</Label>
                          <Input id="cardName" placeholder="John Doe" />
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="expiry">Expiry Date</Label>
                            <Input id="expiry" placeholder="MM/YY" maxLength={5} />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cvv">CVV</Label>
                            <Input id="cvv" placeholder="123" maxLength={4} />
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-2 rounded-lg bg-muted p-3 text-sm text-muted-foreground">
                      <Lock className="h-4 w-4" />
                      Your payment information is encrypted and secure
                    </div>

                    <div className="flex gap-4">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => setStep(1)}
                      >
                        Back
                      </Button>
                      <Button
                        className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                        onClick={() => setStep(3)}
                      >
                        Review Order
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 3: Review */}
              {step === 3 && (
                <Card className="border-0 shadow-sm">
                  <CardHeader>
                    <CardTitle>Review Your Order</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Shipping Summary */}
                    <div className="rounded-lg border border-border p-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-foreground">Shipping Address</h3>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-primary"
                          onClick={() => setStep(1)}
                        >
                          Edit
                        </Button>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">
                        John Doe<br />
                        123 Main Street, Apt 4B<br />
                        New York, NY 10001<br />
                        (555) 123-4567
                      </p>
                      <Separator className="my-4" />
                      <div className="flex items-center gap-2 text-sm">
                        <Truck className="h-4 w-4 text-primary" />
                        <span>
                          {shippingMethod === "express"
                            ? "Express (1-2 days)"
                            : shippingMethod === "standard"
                            ? "Standard (3-5 days)"
                            : "Free (7-10 days)"}
                        </span>
                      </div>
                    </div>

                    {/* Payment Summary */}
                    <div className="rounded-lg border border-border p-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-foreground">Payment Method</h3>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-primary"
                          onClick={() => setStep(2)}
                        >
                          Edit
                        </Button>
                      </div>
                      <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                        <CreditCard className="h-4 w-4" />
                        <span>Visa ending in 3456</span>
                      </div>
                    </div>

                    {/* Items Summary */}
                    <div className="rounded-lg border border-border p-4">
                      <h3 className="mb-4 font-semibold text-foreground">
                        Items ({itemCount})
                      </h3>
                      <div className="space-y-4">
                        {items.map((item) => (
                          <div key={item.id} className="flex gap-4">
                            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-contain p-1"
                              />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-foreground line-clamp-1">
                                {item.name}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                Qty: {item.quantity}
                              </p>
                            </div>
                            <span className="font-medium text-foreground">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => setStep(2)}
                      >
                        Back
                      </Button>
                      <Button
                        className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                        onClick={handlePlaceOrder}
                      >
                        Place Order
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Items ({itemCount})
                    </span>
                    <span className="text-foreground">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-foreground">
                      {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Estimated Tax</span>
                    <span className="text-foreground">${tax.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-foreground">Order Total</span>
                    <span className="text-foreground">${total.toFixed(2)}</span>
                  </div>

                  {/* Items Preview */}
                  <Separator />
                  <div className="space-y-3">
                    {items.slice(0, 3).map((item) => (
                      <div key={item.id} className="flex gap-3">
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-muted">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-contain p-1"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-foreground line-clamp-2">
                            {item.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Qty: {item.quantity}
                          </p>
                        </div>
                      </div>
                    ))}
                    {items.length > 3 && (
                      <p className="text-xs text-muted-foreground">
                        +{items.length - 3} more items
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
