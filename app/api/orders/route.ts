import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Datos de pedidos simulados
    const orders = [
      {
        id: 1,
        userId: 1,
        status: "completed",
        total: 789.97,
        shippingAddress: "123 Calle Principal, Ciudad, País",
        shippingMethod: "standard",
        paymentMethod: "card",
        items: [
          {
            id: 1,
            productId: 1,
            quantity: 1,
            price: 589.99,
            product: {
              id: 1,
              name: "Intel Core i9-14900K",
              price: 589.99,
            },
          },
          {
            id: 2,
            productId: 3,
            quantity: 1,
            price: 189.99,
            product: {
              id: 3,
              name: "Corsair Vengeance DDR5 32GB",
              price: 189.99,
            },
          },
        ],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]

    return NextResponse.json(orders)
  } catch (error) {
    console.error("Error fetching orders:", error)
    return NextResponse.json({ error: "Error fetching orders" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Simular la creación de un pedido
    const order = {
      id: Math.floor(Math.random() * 1000) + 1,
      userId: body.userId,
      status: "pending",
      total: body.total,
      shippingAddress: body.shippingAddress,
      shippingMethod: body.shippingMethod,
      paymentMethod: body.paymentMethod,
      items: body.items.map((item, index) => ({
        id: index + 1,
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
      })),
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    console.error("Error creating order:", error)
    return NextResponse.json({ error: "Error creating order" }, { status: 500 })
  }
}
