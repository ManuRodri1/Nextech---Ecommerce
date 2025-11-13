import Link from "next/link"
import Image from "next/image"
import { Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-black">
      <div className="container px-4 py-12 mx-auto">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Image src="/logo.png" alt="NexTech Components Logo" width={40} height={40} />
              <h3 className="text-lg font-bold font-orbitron text-gold">NexTech Components</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Tu destino definitivo para encontrar componentes de alto rendimiento para computadoras de escritorio,
              laptops gaming y estaciones de trabajo.
            </p>
            <div className="flex space-x-4">
              <Link
                href="https://www.linkedin.com/in/josé-manuel-de-jesús-rodríguez-5a0981177/"
                target="_blank"
                className="text-muted-foreground hover:text-gold"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
              <Link
                href="https://www.instagram.com/manurodri_1/"
                target="_blank"
                className="text-muted-foreground hover:text-gold"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gold">Productos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products/cpus" className="text-muted-foreground hover:text-gold">
                  Procesadores (CPUs)
                </Link>
              </li>
              <li>
                <Link href="/products/gpus" className="text-muted-foreground hover:text-gold">
                  Tarjetas Gráficas (GPUs)
                </Link>
              </li>
              <li>
                <Link href="/products/ram" className="text-muted-foreground hover:text-gold">
                  Memorias RAM
                </Link>
              </li>
              <li>
                <Link href="/products/storage" className="text-muted-foreground hover:text-gold">
                  Almacenamiento
                </Link>
              </li>
              <li>
                <Link href="/products/kits" className="text-muted-foreground hover:text-gold">
                  Kits de Armado
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gold">Empresa</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-gold">
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-gold">
                  Contacto
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-gold">
                  Blog Tecnológico
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gold">Atención al Cliente</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold" />
                <span className="text-muted-foreground">1849-350-5967</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold" />
                <span className="text-muted-foreground">soporte@nextech.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold" />
                <span className="text-muted-foreground">Santo Domingo, Avenida Independencia No. 5</span>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-gold">
                  Atención al Cliente
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-gold/20 pt-8 mt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">
            Diseñada por ING. Jose M. De Jesus R. - NextTech Components. Todos los derechos reservados.
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <Link href="/privacy" className="hover:text-gold">
              Política de Privacidad
            </Link>
            <Link href="/terms" className="hover:text-gold">
              Términos de Servicio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
