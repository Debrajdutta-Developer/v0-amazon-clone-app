"use client"

import { Header } from "@/components/header"
import { HeroBanner } from "@/components/hero-banner"
import { CategoryGrid } from "@/components/category-grid"
import { DealsSection } from "@/components/deals-section"
import { Footer } from "@/components/footer"
import { products } from "@/lib/store"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section with Category Overlay */}
        <div className="relative">
          <HeroBanner />
          
          {/* Category Cards Overlay */}
          <div className="relative z-10 mx-auto -mt-24 max-w-7xl px-4 sm:-mt-32 lg:-mt-40">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <CategoryCard
                title="Electronics"
                image="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=300&fit=crop"
                link="/category/electronics"
              />
              <CategoryCard
                title="Home & Kitchen"
                image="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop"
                link="/category/home-kitchen"
              />
              <CategoryCard
                title="Fashion"
                image="https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=300&fit=crop"
                link="/category/fashion"
              />
              <CategoryCard
                title="Books"
                image="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300&h=300&fit=crop"
                link="/category/books"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 pt-8">
          {/* Category Navigation */}
          <CategoryGrid />

          {/* Today's Deals */}
          <DealsSection
            title="Today's Deals"
            filterFn={(p) => p.filter((item) => item.originalPrice)}
          />

          {/* Best Sellers */}
          <DealsSection
            title="Best Sellers in Electronics"
            filterFn={(p) => p.filter((item) => item.category === "Electronics")}
          />

          {/* Product Grid Section */}
          <section className="py-8">
            <h2 className="mb-6 text-2xl font-bold text-foreground">
              Recommended for You
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {products.map((product) => (
                <ProductGridCard key={product.id} product={product} />
              ))}
            </div>
          </section>

          {/* Featured Brands */}
          <section className="py-8">
            <h2 className="mb-6 text-2xl font-bold text-foreground">
              Featured Brands
            </h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <BrandCard name="Apple" deals="Up to 30% off" />
              <BrandCard name="Samsung" deals="Save on Galaxy" />
              <BrandCard name="Sony" deals="Headphones sale" />
              <BrandCard name="Nike" deals="New arrivals" />
            </div>
          </section>

          {/* Recently Viewed - Placeholder */}
          <DealsSection
            title="More items to explore"
            filterFn={(p) => p.slice(0, 8)}
          />
        </div>
      </main>

      <Footer />
    </div>
  )
}

function CategoryCard({
  title,
  image,
  link,
}: {
  title: string
  image: string
  link: string
}) {
  return (
    <a
      href={link}
      className="group block overflow-hidden rounded-lg bg-card shadow-md transition-shadow hover:shadow-lg"
    >
      <div className="p-4">
        <h3 className="mb-3 text-lg font-bold text-foreground">{title}</h3>
        <div className="aspect-square overflow-hidden rounded-md">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        </div>
        <p className="mt-3 text-sm text-primary hover:underline">Shop now</p>
      </div>
    </a>
  )
}

function ProductGridCard({ product }: { product: typeof products[0] }) {
  return (
    <a
      href={`/product/${product.id}`}
      className="group block overflow-hidden rounded-lg bg-card p-3 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="aspect-square overflow-hidden rounded-md bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain p-2 transition-transform group-hover:scale-105"
        />
      </div>
      <div className="mt-2">
        <p className="line-clamp-2 text-sm text-foreground">{product.name}</p>
        <p className="mt-1 font-bold text-foreground">${product.price.toFixed(2)}</p>
      </div>
    </a>
  )
}

function BrandCard({ name, deals }: { name: string; deals: string }) {
  return (
    <div className="group cursor-pointer rounded-lg bg-card p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
      <h3 className="text-xl font-bold text-foreground">{name}</h3>
      <p className="mt-1 text-sm text-primary">{deals}</p>
      <p className="mt-3 text-sm text-muted-foreground hover:underline">
        See all deals
      </p>
    </div>
  )
}
