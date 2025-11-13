"use server"

import { revalidatePath } from "next/cache"

type CheckoutData = {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  apartment?: string
  city: string
  state: string
  zip: string
  paymentMethod: string
  shippingMethod: string
  cartItems: {
    id: number
    name: string
    price: number
    quantity: number
  }[]
  subtotal: number
}

export async function createOrder(data: CheckoutData) {
  try {
    // Simular la creación de un pedido
    console.log("Creando pedido con datos:", data)

    // Generar un ID de pedido aleatorio
    const orderId = `NT${Math.floor(10000 + Math.random() * 90000)}`

    // En una implementación real, aquí se procesaría el pago y se guardaría en la base de datos

    revalidatePath("/products")

    return {
      success: true,
      orderId: orderId,
    }
  } catch (error) {
    console.error("Error creating order:", error)
    return {
      success: false,
      error: "Error al procesar el pedido. Por favor, inténtalo de nuevo.",
    }
  }
}
