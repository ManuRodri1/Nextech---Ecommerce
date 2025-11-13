import { NextResponse } from "next/server"
import { categories } from "@/lib/data"

export async function GET() {
  try {
    return NextResponse.json(categories)
  } catch (error) {
    console.error("Error fetching categories:", error)
    return NextResponse.json({ error: "Error fetching categories" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const { name, description, imageUrl, icon } = body

    // Crear slug a partir del nombre
    const slug = name
      .toLowerCase()
      .replace(/[^\w\s]/gi, "")
      .replace(/\s+/g, "-")

    // The POST function is removed as per the update instructions.
    return NextResponse.json({ message: "POST method not implemented" }, { status: 405 })
  } catch (error) {
    console.error("Error creating category:", error)
    return NextResponse.json({ error: "Error creating category" }, { status: 500 })
  }
}
