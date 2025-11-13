import { Suspense } from "react"
import { ProductGrid } from "@/components/product-grid"
import { ProductsLoading } from "@/components/products-loading"
import { categories } from "@/lib/data"

export default function CategoryPage({ params }: { params: { category: string } }) {
  const category = categories.find((cat) => cat.slug === params.category)

  return (
    <div className="container px-4 py-12 mx-auto">
      <div className="flex flex-col items-center text-center space-y-2 mb-12">
        <h1 className="text-3xl font-bold tracking-tight font-orbitron text-gold">
          {category ? category.name : "Categoría"}
        </h1>
        <p className="text-muted-foreground max-w-[600px]">
          {category ? category.description : "Explora nuestra selección de productos"}
        </p>
      </div>
      <Suspense fallback={<ProductsLoading />}>
        <ProductGrid categorySlug={params.category} />
      </Suspense>
    </div>
  )
}
