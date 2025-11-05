import { Header } from "@/components/header"
import { HeroSlider } from "@/components/hero-slider"
import { CategoryCard } from "@/components/category-card"
import { ProductCard } from "@/components/product-card"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { mockCategories, mockProducts } from "@/lib/mock-data"
import { ArrowRight, Shield, Truck, Headphones } from "lucide-react"
import Link from "next/link"
import { WhatsAppFloatButton } from "@/components/whatsapp-float-button"

export default function HomePage() {
  const featuredProducts = mockProducts.filter((p) => p.featured)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <HeroSlider />

        {/* Features Section */}
        <section className="py-12 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Garantía de Calidad</h3>
                  <p className="text-sm text-muted-foreground">Productos certificados con garantía extendida</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Truck className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Envío e Instalación</h3>
                  <p className="text-sm text-muted-foreground">Instalación profesional incluida en toda Colombia</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Headphones className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Soporte 24/7</h3>
                  <p className="text-sm text-muted-foreground">Atención personalizada vía WhatsApp y teléfono</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestras Categorías</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explora nuestra amplia selección de productos para bienestar y seguridad
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {mockCategories.map((category) => (
                <CategoryCard
                  key={category.id}
                  name={category.name}
                  description={category.description || ""}
                  image={category.image_url || ""}
                  slug={category.slug}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Productos Destacados</h2>
                <p className="text-lg text-muted-foreground">Los más vendidos y recomendados por nuestros clientes</p>
              </div>
              <Link href="/productos" className="hidden md:block">
                <Button variant="outline" size="lg">
                  Ver Todos
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="text-center mt-8 md:hidden">
              <Link href="/productos">
                <Button size="lg">
                  Ver Todos los Productos
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Necesitas Asesoría Personalizada?</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
              Nuestro equipo de expertos está listo para ayudarte a elegir el producto perfecto para tus necesidades
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/573123456789" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  Contactar por WhatsApp
                </Button>
              </a>
              <Link href="/contacto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary"
                >
                  Formulario de Contacto
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloatButton />
    </div>
  )
}
