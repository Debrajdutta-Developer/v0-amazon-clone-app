"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Laptop,
  Home,
  Shirt,
  BookOpen,
  Gamepad2,
  Dumbbell,
  Sparkles,
  Heart,
} from "lucide-react"

const categories = [
  { name: "Electronics", icon: Laptop, image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200&h=200&fit=crop" },
  { name: "Home & Kitchen", icon: Home, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop" },
  { name: "Fashion", icon: Shirt, image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=200&h=200&fit=crop" },
  { name: "Books", icon: BookOpen, image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=200&h=200&fit=crop" },
  { name: "Toys & Games", icon: Gamepad2, image: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=200&h=200&fit=crop" },
  { name: "Sports", icon: Dumbbell, image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=200&h=200&fit=crop" },
  { name: "Beauty", icon: Sparkles, image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&h=200&fit=crop" },
  { name: "Health", icon: Heart, image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=200&h=200&fit=crop" },
]

export function CategoryGrid() {
  return (
    <section className="py-8">
      <h2 className="mb-6 text-2xl font-bold text-foreground">Shop by Category</h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
        {categories.map((category) => {
          const Icon = category.icon
          return (
            <Link key={category.name} href={`/category/${category.name.toLowerCase()}`}>
              <Card className="group cursor-pointer border-0 bg-card shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
                <CardContent className="flex flex-col items-center gap-3 p-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <span className="text-center text-sm font-medium text-foreground">
                    {category.name}
                  </span>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
