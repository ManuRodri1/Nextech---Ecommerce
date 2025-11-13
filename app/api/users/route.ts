import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Datos de usuario simulados
    const users = [
      {
        id: 1,
        email: "usuario@ejemplo.com",
        firstName: "Usuario",
        lastName: "Ejemplo",
        phone: "123-456-7890",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]

    return NextResponse.json(users)
  } catch (error) {
    console.error("Error fetching users:", error)
    return NextResponse.json({ error: "Error fetching users" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Simular la creación de un usuario
    const user = {
      id: 2,
      email: body.email,
      firstName: body.firstName,
      lastName: body.lastName,
      phone: body.phone,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    return NextResponse.json(user, { status: 201 })
  } catch (error) {
    console.error("Error creating user:", error)
    return NextResponse.json({ error: "Error creating user" }, { status: 500 })
  }
}
