"use client"

import Link from "next/link"
import { ShoppingCart, Menu, Phone, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"

export function Header() {
  const { totalItems } = useCart()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-xl">
              IG
            </div>
            <span className="hidden font-bold text-xl sm:inline-block">Innova Group</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium transition-colors hover:text-primary">
              Inicio
            </Link>
            <Link href="/productos" className="text-sm font-medium transition-colors hover:text-primary">
              Productos
            </Link>
            <Link href="/contacto" className="text-sm font-medium transition-colors hover:text-primary">
              Contacto
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://wa.me/573123456789"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            <Phone className="h-4 w-4" />
            <span>+57 312 345 6789</span>
          </a>

          <Link href="/admin" className="hidden md:block">
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Shield className="h-4 w-4" />
              Admin
            </Button>
          </Link>

          <Link href="/carrito">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                >
                  {totalItems}
                </Badge>
              )}
            </Button>
          </Link>

          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/" className="text-lg font-medium transition-colors hover:text-primary">
                  Inicio
                </Link>
                <Link href="/productos" className="text-lg font-medium transition-colors hover:text-primary">
                  Productos
                </Link>
                <Link href="/contacto" className="text-lg font-medium transition-colors hover:text-primary">
                  Contacto
                </Link>
                <Link href="/admin" className="flex items-center gap-2 text-lg font-medium text-primary">
                  <Shield className="h-5 w-5" />
                  <span>Panel Admin</span>
                </Link>
                <a
                  href="https://wa.me/573123456789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-lg font-medium text-primary"
                >
                  <Phone className="h-5 w-5" />
                  <span>WhatsApp</span>
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
