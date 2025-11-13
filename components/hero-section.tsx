import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Cpu, Zap } from "lucide-react"

export function HeroSection() {
  return (
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 to-black/70" />
      <div
        className="relative h-[70vh] flex items-center justify-start bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero-bg.png')" }}
      >
        <div className="container px-4 mx-auto">
          <div className="max-w-lg space-y-6 text-white">
            <div className="inline-block px-4 py-1 rounded-full bg-gold/20 border border-gold/30">
              <p className="text-sm font-medium text-gold">Componentes de Alto Rendimiento</p>
            </div>
            <div className="flex flex-col items-center gap-6 md:items-start">
              <Image
                src="/logo.png"
                alt="NexTech Components Logo"
                width={120}
                height={120}
                className="block mb-4"
                priority
              />
              <h1 className="text-4xl font-bold tracking-tight font-orbitron sm:text-5xl md:text-6xl text-center md:text-left">
                Construye tu <span className="text-gold">Futuro Digital</span> en grande
              </h1>
            </div>
            <p className="text-lg md:text-xl">
              Bienvenido a NexTech Components, tu destino definitivo para encontrar componentes de alto rendimiento para
              computadoras de escritorio, laptops gaming y estaciones de trabajo.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-gold text-black hover:bg-gold-light">
                <Link href="/products">
                  <Cpu className="h-4 w-4 mr-2" />
                  Explorar Componentes
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-gold border-gold hover:bg-gold/10">
                <Link href="/products/kits">
                  <Zap className="h-4 w-4 mr-2" />
                  Kits de Armado
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
