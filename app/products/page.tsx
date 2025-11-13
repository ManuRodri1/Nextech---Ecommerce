import { Suspense } from "react"
import { ProductGrid } from "@/components/product-grid"
import { ProductsLoading } from "@/components/products-loading"

export default function ProductsPage() {
  return (
    <div className="container px-4 py-12 mx-auto">
      <div className="flex flex-col items-center text-center space-y-2 mb-12">
        <h1 className="text-3xl font-bold tracking-tight font-orbitron text-gold">Todos los Productos</h1>
        <p className="text-muted-foreground max-w-[600px]">
          Explora nuestra colección completa de componentes de alto rendimiento
        </p>
      </div>
      <Suspense fallback={<ProductsLoading />}>
        <ProductGrid />
      </Suspense>
    </div>
  )
}
