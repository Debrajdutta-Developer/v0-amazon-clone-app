"use client"

import Image from "next/image"
import Link from "next/link"
import { Star, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Product, useCartStore } from "@/lib/store"

interface ProductCardProps {
  product: Product
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${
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

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <Card className="group relative overflow-hidden border-0 bg-card shadow-sm transition-shadow hover:shadow-md">
      <Link href={`/product/${product.id}`}>
        <div className="relative aspect-square overflow-hidden bg-muted p-4">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain transition-transform group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          {discount > 0 && (
            <Badge className="absolute left-2 top-2 bg-destructive text-destructive-foreground">
              {discount}% off
            </Badge>
          )}
        </div>
      </Link>
      <CardContent className="flex flex-col gap-2 p-4">
        <Link href={`/product/${product.id}`}>
          <h3 className="line-clamp-2 text-sm font-medium leading-tight text-foreground hover:text-primary">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-2">
          <StarRating rating={product.rating} />
          <span className="text-xs text-muted-foreground">
            {product.reviews.toLocaleString()}
          </span>
        </div>

        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-xl font-bold text-foreground">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {product.prime && (
          <div className="flex items-center gap-1 text-xs">
            <Check className="h-4 w-4 text-primary" />
            <span className="font-semibold text-primary">prime</span>
            <span className="text-muted-foreground">FREE Delivery</span>
          </div>
        )}

        <Button
          onClick={() => addItem(product)}
          className="mt-2 w-full bg-primary text-primary-foreground hover:bg-primary/90"
          size="sm"
        >
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  )
}
