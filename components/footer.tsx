import Link from "next/link"
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-xl">
                IG
              </div>
              <span className="font-bold text-xl">Innova Group</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Distribuidor autorizado de saunas, baños turcos y sistemas de seguridad en Colombia.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Productos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/productos?categoria=saunas"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Saunas
                </Link>
              </li>
              <li>
                <Link
                  href="/productos?categoria=turcos"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Baños Turcos
                </Link>
              </li>
              <li>
                <Link
                  href="/productos?categoria=camaras-seguridad"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Cámaras de Seguridad
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Empresa</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/nosotros" className="text-muted-foreground hover:text-primary transition-colors">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-muted-foreground hover:text-primary transition-colors">
                  Contacto
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-muted-foreground hover:text-primary transition-colors">
                  Admin
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contacto</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 text-primary" />
                <div>
                  <a href="tel:+573123456789" className="text-muted-foreground hover:text-primary transition-colors">
                    +57 312 345 6789
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 text-primary" />
                <a
                  href="mailto:contacto@innovagroup.com"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  contacto@innovagroup.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-primary" />
                <span className="text-muted-foreground">Bogotá, Colombia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Innova Group. Todos los derechos reservados.</p>
          <p className="mt-2">Desarrollado por Juan Diego Bohórquez Tique</p>
        </div>
      </div>
    </footer>
  )
}
