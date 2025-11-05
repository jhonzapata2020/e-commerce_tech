"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Check } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import type { Product } from "@/lib/types"

interface AddToCartButtonProps {
  product: Product
  quantity?: number
  className?: string
}

export function AddToCartButton({ product, quantity = 1, className }: AddToCartButtonProps) {
  const { addItem } = useCart()
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    addItem(product, quantity)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  if (product.stock === 0) {
    return (
      <Button className={className} disabled>
        Agotado
      </Button>
    )
  }

  return (
    <Button className={className} onClick={handleAddToCart} disabled={isAdded}>
      {isAdded ? (
        <>
          <Check className="mr-2 h-4 w-4" />
          Agregado
        </>
      ) : (
        <>
          <ShoppingCart className="mr-2 h-4 w-4" />
          Agregar al Carrito
        </>
      )}
    </Button>
  )
}
