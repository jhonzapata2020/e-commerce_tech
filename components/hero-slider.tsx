"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const slides = [
  {
    id: 1,
    title: "Saunas de Lujo",
    subtitle: "Experimenta la relajación perfecta",
    description: "Saunas finlandesas e infrarrojas de la más alta calidad",
    image: "/luxury-sauna-category.jpg",
    cta: "Ver Saunas",
    link: "/productos?categoria=saunas",
  },
  {
    id: 2,
    title: "Baños Turcos",
    subtitle: "Vapor y bienestar en tu hogar",
    description: "Sistemas completos de vapor con tecnología avanzada",
    image: "/turkish-bath-steam-room-category.jpg",
    cta: "Ver Turcos",
    link: "/productos?categoria=turcos",
  },
  {
    id: 3,
    title: "Seguridad Profesional",
    subtitle: "Protege lo que más importa",
    description: "Sistemas de videovigilancia 4K con monitoreo remoto",
    image: "/security-camera-system-category.jpg",
    cta: "Ver Cámaras",
    link: "/productos?categoria=camaras-seguridad",
  },
]

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  return (
    <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden bg-muted">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            index === currentSlide ? "opacity-100" : "opacity-0",
          )}
        >
          <Image
            src={slide.image || "/placeholder.svg"}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />

          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl text-white">
                <h2 className="text-4xl md:text-6xl font-bold mb-4 text-balance">{slide.title}</h2>
                <p className="text-xl md:text-2xl mb-2 text-balance">{slide.subtitle}</p>
                <p className="text-lg md:text-xl mb-8 text-muted-foreground text-balance">{slide.description}</p>
                <Link href={slide.link}>
                  <Button size="lg" className="text-lg">
                    {slide.cta}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/20 hover:bg-white/30 text-white"
        onClick={goToPrevious}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/20 hover:bg-white/30 text-white"
        onClick={goToNext}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={cn(
              "h-2 rounded-full transition-all",
              index === currentSlide ? "w-8 bg-white" : "w-2 bg-white/50 hover:bg-white/75",
            )}
          />
        ))}
      </div>
    </div>
  )
}
