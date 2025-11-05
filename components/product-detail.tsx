"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Minus, Plus, Package, Shield, Truck } from "lucide-react"
import type { Product } from "@/lib/types"
import { mockProducts, mockCategories } from "@/lib/mock-data"
import { AddToCartButton } from "./add-to-cart-button"

interface ProductDetailProps {
  product: Product
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

  const category = mockCategories.find((c) => c.id === product.category_id)
  const relatedProducts = mockProducts
    .filter((p) => p.category_id === product.category_id && p.id !== product.id)
    .slice(0, 3)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1)
    }
  }

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-primary transition-colors">
          Inicio
        </Link>
        <span>/</span>
        <Link href="/productos" className="hover:text-primary transition-colors">
          Productos
        </Link>
        {category && (
          <>
            <span>/</span>
            <Link href={`/productos?categoria=${category.slug}`} className="hover:text-primary transition-colors">
              {category.name}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Image Gallery */}
        <div>
          <div className="relative aspect-square mb-4 rounded-lg overflow-hidden bg-muted">
            <Image
              src={product.images[selectedImage] || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
            {product.featured && <Badge className="absolute top-4 right-4 bg-accent">Destacado</Badge>}
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                  selectedImage === index ? "border-primary" : "border-transparent hover:border-muted-foreground"
                }`}
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${product.name} - ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <Link
            href={`/productos?categoria=${category?.slug}`}
            className="text-sm text-primary hover:underline mb-2 inline-block"
          >
            {category?.name}
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-4xl font-bold text-primary mb-6">{formatPrice(product.price)}</p>

          <p className="text-muted-foreground mb-6 leading-relaxed">{product.description}</p>

          {/* Stock Status */}
          <div className="mb-6">
            {product.stock > 0 ? (
              <div className="flex items-center gap-2 text-sm">
                <Package className="h-4 w-4 text-green-600" />
                <span className="text-green-600 font-medium">En stock ({product.stock} disponibles)</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm">
                <Package className="h-4 w-4 text-destructive" />
                <span className="text-destructive font-medium">Agotado</span>
              </div>
            )}
          </div>

          {/* Quantity Selector */}
          {product.stock > 0 && (
            <div className="mb-6">
              <label className="text-sm font-medium mb-2 block">Cantidad</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-lg">
                  <Button variant="ghost" size="icon" onClick={decrementQuantity} disabled={quantity <= 1}>
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <Button variant="ghost" size="icon" onClick={incrementQuantity} disabled={quantity >= product.stock}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <AddToCartButton product={product} quantity={quantity} className="flex-1" />
              </div>
            </div>
          )}

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <Shield className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-medium text-sm">Garantía</p>
                  <p className="text-xs text-muted-foreground">2 años</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <Truck className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-medium text-sm">Envío</p>
                  <p className="text-xs text-muted-foreground">Gratis</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <Package className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-medium text-sm">Instalación</p>
                  <p className="text-xs text-muted-foreground">Incluida</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* WhatsApp Contact */}
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">¿Necesitas más información?</h3>
              <p className="text-sm text-muted-foreground mb-4">Contáctanos por WhatsApp para asesoría personalizada</p>
              <a
                href={`https://wa.me/573123456789?text=Hola, estoy interesado en ${product.name}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="w-full bg-transparent">
                  Contactar por WhatsApp
                </Button>
              </a>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="specifications" className="mb-16">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="specifications">Especificaciones</TabsTrigger>
          <TabsTrigger value="description">Descripción</TabsTrigger>
        </TabsList>
        <TabsContent value="specifications" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-4">Especificaciones Técnicas</h3>
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="border-b pb-3">
                    <dt className="text-sm font-medium text-muted-foreground mb-1 capitalize">
                      {key.replace(/_/g, " ")}
                    </dt>
                    <dd className="text-sm font-semibold">{String(value)}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="description" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-4">Descripción del Producto</h3>
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Productos Relacionados</h2>
            <Link href={`/productos?categoria=${category?.slug}`}>
              <Button variant="outline">Ver Más</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <Card key={relatedProduct.id} className="overflow-hidden group">
                <Link href={`/productos/${relatedProduct.slug}`}>
                  <div className="relative h-48 bg-muted">
                    <Image
                      src={relatedProduct.images[0] || "/placeholder.svg"}
                      alt={relatedProduct.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2 line-clamp-2">{relatedProduct.name}</h3>
                    <p className="text-lg font-bold text-primary">{formatPrice(relatedProduct.price)}</p>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
