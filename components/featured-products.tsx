"use client"

import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Star } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { products } from "@/lib/data"

export function FeaturedProducts() {
  return (
    <section className="space-y-6">
      <div className="flex flex-col items-center text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-orbitron text-gold">Productos Destacados</h2>
        <p className="text-muted-foreground max-w-[600px]">
          Componentes de alto rendimiento seleccionados por nuestros expertos
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.slice(0, 4).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <Card className="overflow-hidden group tech-card">
      <Link href={`/products/detail/${product.id}`}>
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-contain p-4 transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
          {product.isNew && <Badge className="absolute top-2 right-2 bg-gold text-black">Nuevo</Badge>}
        </div>
      </Link>
      <CardContent className="p-4">
        <Link href={`/products/detail/${product.id}`} className="hover:text-gold">
          <h3 className="font-medium">{product.name}</h3>
        </Link>
        <div className="flex items-center mt-1 space-x-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-3 w-3 ${i < Math.floor(Number(product.rating)) ? "fill-gold text-gold" : "text-muted-foreground"}`}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">{product.rating}</span>
        </div>
        <p className="font-bold mt-1 text-gold">${product.price.toFixed(2)}</p>
        <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{product.description}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full bg-gold hover:bg-gold-light text-black" size="sm" onClick={() => addToCart(product)}>
          <ShoppingCart className="h-4 w-4 mr-2" />
          Añadir al Carrito
        </Button>
      </CardFooter>
    </Card>
  )
}
