"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const slides = [
  {
    id: 1,
    title: "Spring Sale Event",
    subtitle: "Save up to 50% on selected items",
    bgColor: "from-amber-100 to-orange-100",
    textColor: "text-foreground",
  },
  {
    id: 2,
    title: "New Tech Arrivals",
    subtitle: "Discover the latest electronics",
    bgColor: "from-blue-100 to-cyan-100",
    textColor: "text-foreground",
  },
  {
    id: 3,
    title: "Home & Kitchen",
    subtitle: "Transform your living space",
    bgColor: "from-green-100 to-emerald-100",
    textColor: "text-foreground",
  },
]

export function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  return (
    <div className="relative h-[300px] overflow-hidden sm:h-[400px] lg:h-[500px]">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br transition-opacity duration-500 ${slide.bgColor} ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="px-8 text-center">
            <h2 className={`mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl ${slide.textColor}`}>
              {slide.title}
            </h2>
            <p className={`text-lg sm:text-xl ${slide.textColor} opacity-80`}>
              {slide.subtitle}
            </p>
            <Button className="mt-6 bg-secondary text-secondary-foreground hover:bg-secondary/90">
              Shop Now
            </Button>
          </div>
        </div>
      ))}

      {/* Navigation arrows */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-card/80 text-foreground hover:bg-card"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-card/80 text-foreground hover:bg-card"
        onClick={nextSlide}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      {/* Slide indicators */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`h-2 w-2 rounded-full transition-colors ${
              index === currentSlide ? "bg-secondary" : "bg-secondary/40"
            }`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  )
}
