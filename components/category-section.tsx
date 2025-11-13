import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import {
  Cpu,
  CpuIcon as Gpu,
  MemoryStickIcon as Memory,
  HardDrive,
  CircuitBoardIcon as Motherboard,
  Zap,
  Fan,
  Monitor,
  Package,
} from "lucide-react"
import { categories } from "@/lib/data"

export function CategorySection() {
  const categoryIcons = {
    Cpu: <Cpu className="h-8 w-8 text-gold" />,
    CpuIcon: <Gpu className="h-8 w-8 text-gold" />,
    MemoryStickIcon: <Memory className="h-8 w-8 text-gold" />,
    HardDrive: <HardDrive className="h-8 w-8 text-gold" />,
    CircuitBoardIcon: <Motherboard className="h-8 w-8 text-gold" />,
    Zap: <Zap className="h-8 w-8 text-gold" />,
    Fan: <Fan className="h-8 w-8 text-gold" />,
    Monitor: <Monitor className="h-8 w-8 text-gold" />,
    Package: <Package className="h-8 w-8 text-gold" />,
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col items-center text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-orbitron text-gold">Categorías</h2>
        <p className="text-muted-foreground max-w-[600px]">
          Explora nuestra amplia selección de componentes de alta calidad
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {categories.slice(0, 6).map((category) => (
          <Link key={category.id} href={`/products/category/${category.slug}`}>
            <Card className="overflow-hidden h-[200px] tech-card">
              <CardContent className="p-0 h-full relative">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-300 hover:scale-105 opacity-30"
                  style={{ backgroundImage: `url(${category.imageUrl})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/80 to-black/40" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 space-y-3">
                  {categoryIcons[category.icon]}
                  <h3 className="text-xl font-bold text-white font-orbitron">{category.name}</h3>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      <div className="flex justify-center mt-4">
        <Link href="/products" className="text-gold hover:text-gold-light font-medium">
          Ver todas las categorías →
        </Link>
      </div>
    </section>
  )
}
