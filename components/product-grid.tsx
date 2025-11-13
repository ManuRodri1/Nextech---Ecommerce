"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Star } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { products } from "@/lib/data"

export function ProductGrid({ categorySlug }: { categorySlug?: string }) {
  const [filteredProducts, setFilteredProducts] = useState(products)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simular carga de datos
    const timer = setTimeout(() => {
      if (categorySlug) {
        setFilteredProducts(products.filter((product) => product.category === categorySlug))
      } else {
        setFilteredProducts(products)
      }
      setLoading(false)
    }, 500)

    return () => clearTimeout(timer)
  }, [categorySlug])

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <Card key={i} className="overflow-hidden group tech-card animate-pulse">
            <div className="relative aspect-square bg-muted"></div>
            <CardContent className="p-4 space-y-2">
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-3 bg-muted rounded w-1/2"></div>
              <div className="h-4 bg-muted rounded w-1/4"></div>
            </CardContent>
            <CardFooter className="p-4 pt-0">
              <div className="h-8 bg-muted rounded w-full"></div>
            </CardFooter>
          </Card>
        ))}
      </div>
    )
  }

  if (filteredProducts.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No se encontraron productos en esta categoría.</p>
        <Button asChild className="mt-4 bg-gold hover:bg-gold-light text-black">
          <Link href="/products">Ver todos los productos</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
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
