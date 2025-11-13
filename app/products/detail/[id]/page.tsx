"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Minus, Plus, ShoppingCart, Star, Zap, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useCart } from "@/components/cart-provider"
import { Skeleton } from "@/components/ui/skeleton"
import { products } from "@/lib/data"

export default function ProductPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  const { addToCart } = useCart()

  useEffect(() => {
    // Simular carga de datos
    const timer = setTimeout(() => {
      const foundProduct = products.find((p) => p.id === Number.parseInt(params.id))
      if (foundProduct) {
        setProduct(foundProduct)
      } else {
        setError("Product not found")
      }
      setLoading(false)
    }, 500)

    return () => clearTimeout(timer)
  }, [params.id])

  const handleAddToCart = () => {
    if (product) {
      addToCart({
        ...product,
        quantity,
      })
    }
  }

  if (loading) {
    return (
      <div className="container px-4 py-12 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <Skeleton className="aspect-square w-full rounded-lg" />
            <div className="flex gap-4">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="aspect-square w-20 rounded-md" />
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <Skeleton className="h-8 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/4 mb-2" />
              <Skeleton className="h-6 w-1/6" />
            </div>
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-40 w-full" />
          </div>
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="container px-4 py-12 mx-auto text-center">
        <h1 className="text-2xl font-bold text-gold">
          {error === "Product not found" ? "Producto no encontrado" : "Error"}
        </h1>
        <p className="mt-4">
          {error === "Product not found"
            ? "El producto que estás buscando no existe."
            : "Ha ocurrido un error al cargar el producto. Por favor, inténtalo de nuevo más tarde."}
        </p>
        <Button asChild className="mt-6 bg-gold text-black hover:bg-gold-light">
          <Link href="/products">Volver a Productos</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container px-4 py-12 mx-auto">
      <div className="flex items-center gap-1 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-gold">
          Inicio
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/products" className="hover:text-gold">
          Productos
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href={`/products/category/${product.category}`} className="hover:text-gold">
          {product.category === "cpus" && "Procesadores"}
          {product.category === "gpus" && "Tarjetas Gráficas"}
          {product.category === "ram" && "Memorias RAM"}
          {product.category === "storage" && "Almacenamiento"}
          {product.category === "motherboards" && "Placas Base"}
          {product.category === "psu" && "Fuentes de Poder"}
          {product.category === "cooling" && "Gabinetes y Enfriamiento"}
          {product.category === "peripherals" && "Periféricos"}
          {product.category === "kits" && "Kits de Armado"}
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-lg border border-gold/20 tech-card">
            <Image
              src={product.images[selectedImage] || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-contain p-6"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            {product.isNew && <Badge className="absolute top-4 right-4 bg-gold text-black">Nuevo</Badge>}
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2">
            {product.images.map((image, index) => (
              <button
                key={index}
                className={`relative aspect-square w-20 overflow-hidden rounded-md border border-gold/20 tech-card flex-shrink-0 ${
                  selectedImage === index ? "ring-2 ring-gold" : ""
                }`}
                onClick={() => setSelectedImage(index)}
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${product.name} - Imagen ${index + 1}`}
                  fill
                  className="object-contain p-2"
                  sizes="80px"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold font-orbitron">{product.name}</h1>
              {product.isNew && <Badge className="bg-gold text-black">Nuevo</Badge>}
            </div>
            <div className="flex items-center mt-2 space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < Math.floor(Number(product.rating)) ? "fill-gold text-gold" : "text-muted-foreground"}`}
                />
              ))}
              <span className="text-sm text-muted-foreground ml-1">{product.rating} (120 reseñas)</span>
            </div>
            <p className="text-2xl font-bold mt-2 text-gold">${product.price.toFixed(2)}</p>
          </div>

          <p className="text-muted-foreground">{product.description}</p>

          <div className="space-y-4">
            <div>
              <h3 className="font-medium mb-2">Cantidad</h3>
              <div className="flex items-center">
                <Button
                  variant="outline"
                  size="icon"
                  className="border-gold/30 text-gold"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-gold/30 text-gold"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <Button size="lg" className="w-full bg-gold hover:bg-gold-light text-black" onClick={handleAddToCart}>
            <ShoppingCart className="h-5 w-5 mr-2" />
            Añadir al Carrito
          </Button>

          <div className="flex flex-col space-y-2 p-4 border border-gold/20 rounded-lg tech-card">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-gold" />
              <span className="font-medium">Garantía de 2 años del fabricante</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-gold" />
              <span className="font-medium">Envío rápido en 24-48 horas</span>
            </div>
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-gold" />
              <span className="font-medium">Devoluciones gratuitas por 30 días</span>
            </div>
          </div>

          <Tabs defaultValue="specs">
            <TabsList className="w-full bg-secondary border-b border-gold/20">
              <TabsTrigger value="specs" className="flex-1 data-[state=active]:text-gold">
                Especificaciones
              </TabsTrigger>
              <TabsTrigger value="compatibility" className="flex-1 data-[state=active]:text-gold">
                Compatibilidad
              </TabsTrigger>
              <TabsTrigger value="warranty" className="flex-1 data-[state=active]:text-gold">
                Garantía
              </TabsTrigger>
            </TabsList>
            <TabsContent value="specs" className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                {product.specs &&
                  Object.entries(product.specs).map(([key, value]) => (
                    <div key={key}>
                      <h4 className="font-medium text-gold">
                        {key.replace("_", " ").charAt(0).toUpperCase() + key.replace("_", " ").slice(1)}
                      </h4>
                      <p className="text-sm text-muted-foreground">{value}</p>
                    </div>
                  ))}
              </div>
            </TabsContent>
            <TabsContent value="compatibility" className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                {product.compatibilidad &&
                  Object.entries(product.compatibilidad).map(([key, value]) => (
                    <div key={key}>
                      <h4 className="font-medium text-gold">
                        {key.replace("_", " ").charAt(0).toUpperCase() + key.replace("_", " ").slice(1)}
                      </h4>
                      <p className="text-sm text-muted-foreground">{value}</p>
                    </div>
                  ))}
              </div>
            </TabsContent>
            <TabsContent value="warranty" className="space-y-4 pt-4">
              <div>
                <h4 className="font-medium text-gold">Garantía del Fabricante</h4>
                <p className="text-sm text-muted-foreground">
                  Este producto cuenta con 2 años de garantía por defectos de fabricación.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-gold">Política de Devoluciones</h4>
                <p className="text-sm text-muted-foreground">
                  Aceptamos devoluciones dentro de los 30 días posteriores a la entrega. Los productos deben estar sin
                  usar y en su embalaje original.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-gold">Soporte Técnico</h4>
                <p className="text-sm text-muted-foreground">
                  Ofrecemos soporte técnico especializado para todos nuestros productos. Contáctanos para recibir
                  asistencia.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
