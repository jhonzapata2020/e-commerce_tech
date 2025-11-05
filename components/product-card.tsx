import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/types"
import { AddToCartButton } from "./add-to-cart-button"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const getStockStatus = () => {
    if (product.stock === 0) return { label: "Agotado", variant: "destructive" as const }
    if (product.stock <= 3) return { label: `Solo ${product.stock} disponibles`, variant: "secondary" as const }
    return { label: `${product.stock} disponibles`, variant: "outline" as const }
  }

  const stockStatus = getStockStatus()

  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-shadow">
      <Link href={`/productos/${product.slug}`}>
        <div className="relative h-64 overflow-hidden bg-muted">
          <Image
            src={product.images[0] || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.featured && <Badge className="absolute top-4 right-4 bg-accent">Destacado</Badge>}
          <Badge variant={stockStatus.variant} className="absolute top-4 left-4">
            {stockStatus.label}
          </Badge>
        </div>
      </Link>
      <CardContent className="p-4">
        <Link href={`/productos/${product.slug}`}>
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{product.description}</p>
        <p className="text-2xl font-bold text-primary">{formatPrice(product.price)}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <AddToCartButton product={product} />
      </CardFooter>
    </Card>
  )
}
