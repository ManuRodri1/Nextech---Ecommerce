import Link from "next/link"
import { Cpu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FeaturedProducts } from "@/components/featured-products"
import { HeroSection } from "@/components/hero-section"
import { CategorySection } from "@/components/category-section"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <div className="container px-4 py-12 mx-auto space-y-16">
        <CategorySection />
        <FeaturedProducts />
        <div className="flex flex-col items-center justify-center space-y-4 text-center p-8 border border-gold/20 rounded-lg tech-card">
          <h2 className="text-3xl font-bold tracking-tight font-orbitron text-gold">Soporte Técnico Especializado</h2>
          <p className="max-w-[600px] text-muted-foreground">
            ¿Necesitas ayuda para elegir los componentes adecuados para tu PC? Nuestro equipo de expertos está listo
            para asesorarte.
          </p>
          <Button asChild size="lg" className="bg-gold text-black hover:bg-gold-light">
            <Link href="/contact">
              <Cpu className="w-4 h-4 mr-2" />
              Contactar Soporte
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
