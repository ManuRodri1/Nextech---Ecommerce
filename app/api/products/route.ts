import { NextResponse } from "next/server"
import { products } from "@/lib/data"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const categorySlug = searchParams.get("category")

    let filteredProducts = products

    if (categorySlug) {
      filteredProducts = products.filter((product) => product.category === categorySlug)
    }

    // Transformar los datos para que sean más fáciles de usar en el frontend
    const formattedProducts = filteredProducts.map((product) => ({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image || "/placeholder.svg",
      category: product.category,
      isNew: product.isNew,
      rating: product.rating,
      description: product.description,
    }))

    return NextResponse.json(formattedProducts)
  } catch (error) {
    console.error("Error fetching products:", error)
    return NextResponse.json({ error: "Error fetching products" }, { status: 500 })
  }
}
