"use client"

import { use } from "react"
import Image from "next/image"
import Link from "next/link"
import { Star, Check, Truck, ShieldCheck, RotateCcw, Minus, Plus, Heart, Share2 } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { products, useCartStore } from "@/lib/store"
import { ProductCard } from "@/components/product-card"
import { useState, useEffect } from "react"

function StarRating({ rating, size = "default" }: { rating: number; size?: "default" | "large" }) {
  const starSize = size === "large" ? "h-5 w-5" : "h-4 w-4"
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${starSize} ${
            star <= Math.floor(rating)
              ? "fill-primary text-primary"
              : star <= rating
              ? "fill-primary/50 text-primary"
              : "fill-muted text-muted"
          }`}
        />
      ))}
    </div>
  )
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const addItem = useCartStore((state) => state.addItem)

  useEffect(() => {
    useCartStore.persist.rehydrate()
  }, [])

  const product = products.find((p) => p.id === id)

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground">Product not found</h1>
            <Link href="/" className="mt-4 text-primary hover:underline">
              Return to homepage
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const relatedProducts = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 6)

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product)
    }
  }

  // Mock multiple images for the gallery
  const productImages = [product.image, product.image, product.image, product.image]

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-muted/50">
          <div className="mx-auto max-w-7xl px-4 py-2">
            <nav className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-primary hover:underline">
                Home
              </Link>
              <span>/</span>
              <Link href={`/category/${product.category.toLowerCase()}`} className="hover:text-primary hover:underline">
                {product.category}
              </Link>
              <span>/</span>
              <span className="line-clamp-1 text-foreground">{product.name}</span>
            </nav>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="grid gap-8 lg:grid-cols-[1fr,400px]">
            {/* Left Section: Images and Details */}
            <div className="grid gap-8 md:grid-cols-[80px,1fr]">
              {/* Thumbnail Gallery */}
              <div className="hidden flex-col gap-2 md:flex">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square overflow-hidden rounded-lg border-2 bg-muted p-1 transition-colors ${
                      selectedImage === index ? "border-primary" : "border-transparent hover:border-muted-foreground/30"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} view ${index + 1}`}
                      width={80}
                      height={80}
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}
              </div>

              {/* Main Image */}
              <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
                <Image
                  src={productImages[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-contain p-8"
                  priority
                />
                {discount > 0 && (
                  <Badge className="absolute left-4 top-4 bg-destructive text-destructive-foreground">
                    {discount}% off
                  </Badge>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-4 top-4 h-10 w-10 rounded-full bg-card/80 hover:bg-card"
                >
                  <Heart className="h-5 w-5" />
                </Button>
              </div>

              {/* Product Details */}
              <div className="md:col-span-2">
                <h1 className="text-2xl font-bold text-foreground lg:text-3xl">
                  {product.name}
                </h1>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <StarRating rating={product.rating} size="large" />
                  <Link href="#reviews" className="text-sm text-primary hover:underline">
                    {product.reviews.toLocaleString()} ratings
                  </Link>
                  <Separator orientation="vertical" className="h-4" />
                  <span className="text-sm text-muted-foreground">
                    1K+ bought in past month
                  </span>
                </div>

                <Separator className="my-6" />

                {/* Price Section */}
                <div className="flex flex-wrap items-baseline gap-3">
                  {discount > 0 && (
                    <Badge variant="destructive" className="text-sm">
                      -{discount}%
                    </Badge>
                  )}
                  <span className="text-3xl font-bold text-foreground">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-lg text-muted-foreground line-through">
                      List: ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                {product.prime && (
                  <div className="mt-3 flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary" />
                    <span className="font-bold text-primary">prime</span>
                    <span className="text-sm text-muted-foreground">
                      FREE delivery Tomorrow
                    </span>
                  </div>
                )}

                <Separator className="my-6" />

                {/* Description */}
                <div>
                  <h2 className="mb-3 text-lg font-bold text-foreground">About this item</h2>
                  <p className="text-muted-foreground">{product.description}</p>
                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      Premium quality materials for long-lasting durability
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      Easy setup and intuitive operation
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      Compatible with most devices and accessories
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      Backed by manufacturer warranty
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Section: Buy Box */}
            <div>
              <Card className="sticky top-24 border-border">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Price */}
                    <div>
                      <span className="text-2xl font-bold text-foreground">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.prime && (
                        <p className="mt-1 text-sm text-muted-foreground">
                          <span className="font-bold text-primary">prime</span> FREE delivery
                        </p>
                      )}
                    </div>

                    {/* Delivery Info */}
                    <div className="rounded-lg bg-muted/50 p-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Truck className="h-4 w-4 text-primary" />
                        <span className="font-medium text-foreground">
                          FREE delivery Tomorrow
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Order within 2 hrs 34 mins
                      </p>
                    </div>

                    {/* Stock Status */}
                    <p className="text-lg font-medium text-green-600">
                      {product.inStock ? "In Stock" : "Out of Stock"}
                    </p>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-muted-foreground">Qty:</span>
                      <div className="flex items-center rounded-lg border border-border">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-12 text-center text-sm font-medium">
                          {quantity}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => setQuantity(Math.min(10, quantity + 1))}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <Button
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                      size="lg"
                      onClick={handleAddToCart}
                    >
                      Add to Cart
                    </Button>
                    <Button
                      variant="secondary"
                      className="w-full"
                      size="lg"
                    >
                      Buy Now
                    </Button>

                    <Separator />

                    {/* Trust Badges */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm">
                        <ShieldCheck className="h-5 w-5 text-muted-foreground" />
                        <span className="text-muted-foreground">Secure transaction</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <RotateCcw className="h-5 w-5 text-muted-foreground" />
                        <span className="text-muted-foreground">30-day return policy</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Truck className="h-5 w-5 text-muted-foreground" />
                        <span className="text-muted-foreground">Ships from ShopZone</span>
                      </div>
                    </div>

                    <Separator />

                    {/* Share */}
                    <Button variant="ghost" className="w-full justify-start gap-2">
                      <Share2 className="h-4 w-4" />
                      Share
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="mt-16">
              <h2 className="mb-6 text-2xl font-bold text-foreground">
                Products related to this item
              </h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}

          {/* Customer Reviews Section */}
          <section id="reviews" className="mt-16">
            <h2 className="mb-6 text-2xl font-bold text-foreground">Customer Reviews</h2>
            <div className="grid gap-8 lg:grid-cols-[300px,1fr]">
              <div>
                <div className="flex items-center gap-3">
                  <StarRating rating={product.rating} size="large" />
                  <span className="text-lg font-medium text-foreground">
                    {product.rating} out of 5
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {product.reviews.toLocaleString()} global ratings
                </p>
                {/* Rating Breakdown */}
                <div className="mt-6 space-y-2">
                  {[5, 4, 3, 2, 1].map((stars) => (
                    <div key={stars} className="flex items-center gap-3">
                      <span className="w-12 text-sm text-primary hover:underline cursor-pointer">
                        {stars} star
                      </span>
                      <div className="h-5 flex-1 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full bg-primary"
                          style={{
                            width: `${stars === 5 ? 70 : stars === 4 ? 20 : stars === 3 ? 6 : stars === 2 ? 2 : 2}%`,
                          }}
                        />
                      </div>
                      <span className="w-8 text-right text-sm text-muted-foreground">
                        {stars === 5 ? "70%" : stars === 4 ? "20%" : stars === 3 ? "6%" : "2%"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sample Reviews */}
              <div className="space-y-6">
                <ReviewCard
                  name="John D."
                  rating={5}
                  title="Excellent product!"
                  date="Reviewed on March 15, 2024"
                  verified
                  content="This exceeded my expectations. The quality is outstanding and it works exactly as described. Highly recommend to anyone looking for a reliable product."
                />
                <ReviewCard
                  name="Sarah M."
                  rating={4}
                  title="Great value for money"
                  date="Reviewed on March 10, 2024"
                  verified
                  content="Very happy with this purchase. Works well and the delivery was fast. Only minor complaint is the packaging could be better, but the product itself is great."
                />
                <ReviewCard
                  name="Michael R."
                  rating={5}
                  title="Best purchase this year"
                  date="Reviewed on March 5, 2024"
                  verified
                  content="I have been using this for a month now and it has been absolutely fantastic. The build quality is excellent and it looks even better in person."
                />
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}

function ReviewCard({
  name,
  rating,
  title,
  date,
  verified,
  content,
}: {
  name: string
  rating: number
  title: string
  date: string
  verified?: boolean
  content: string
}) {
  return (
    <div className="border-b border-border pb-6 last:border-0">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
          <span className="text-sm font-medium text-muted-foreground">
            {name.charAt(0)}
          </span>
        </div>
        <span className="font-medium text-foreground">{name}</span>
      </div>
      <div className="mt-2 flex items-center gap-3">
        <StarRating rating={rating} />
        <span className="font-bold text-foreground">{title}</span>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        {date}
        {verified && (
          <span className="ml-2 text-primary">Verified Purchase</span>
        )}
      </p>
      <p className="mt-3 text-sm text-muted-foreground">{content}</p>
    </div>
  )
}
