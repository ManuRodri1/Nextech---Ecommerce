import { NextResponse } from "next/server"
import { products } from "@/lib/data"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    const product = products.find((p) => p.id === id)

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    return NextResponse.json(product)
  } catch (error) {
    console.error(`Error fetching product with ID ${params.id}:`, error)
    return NextResponse.json({ error: "Error fetching product" }, { status: 500 })
  }
}
