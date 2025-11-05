"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Package, Mail, Phone } from "lucide-react"
import Link from "next/link"

export default function OrderConfirmedPage() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get("orderId")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center py-16 px-4">
        <div className="max-w-2xl w-full">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/20 mb-6">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">¡Pedido Confirmado!</h1>
            <p className="text-lg text-muted-foreground mb-2">Gracias por tu compra</p>
            {orderId && (
              <p className="text-sm text-muted-foreground">
                Número de orden: <span className="font-mono font-semibold">{orderId}</span>
              </p>
            )}
          </div>

          <Card className="mb-6">
            <CardContent className="p-6">
              <h2 className="font-semibold text-lg mb-4">¿Qué sigue?</h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Confirmación por Email</h3>
                    <p className="text-sm text-muted-foreground">
                      Recibirás un correo con los detalles de tu pedido y el seguimiento de envío.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
                    <Package className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Preparación del Pedido</h3>
                    <p className="text-sm text-muted-foreground">
                      Nuestro equipo preparará tu pedido y coordinará la instalación profesional.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Contacto Directo</h3>
                    <p className="text-sm text-muted-foreground">
                      Te contactaremos en las próximas 24 horas para confirmar los detalles de entrega e instalación.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20 mb-6">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">¿Necesitas ayuda?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Nuestro equipo está disponible para responder cualquier pregunta sobre tu pedido.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="https://wa.me/573123456789" target="_blank" rel="noopener noreferrer" className="flex-1">
                  <Button variant="outline" className="w-full bg-transparent">
                    <Phone className="mr-2 h-4 w-4" />
                    Contactar por WhatsApp
                  </Button>
                </a>
                <a href="mailto:contacto@innovagroup.com" className="flex-1">
                  <Button variant="outline" className="w-full bg-transparent">
                    <Mail className="mr-2 h-4 w-4" />
                    Enviar Email
                  </Button>
                </a>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/productos" className="flex-1">
              <Button variant="outline" className="w-full bg-transparent">
                Seguir Comprando
              </Button>
            </Link>
            <Link href="/" className="flex-1">
              <Button className="w-full">Volver al Inicio</Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
