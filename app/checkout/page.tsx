"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronLeft, CreditCard, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/components/ui/use-toast"
import { useCart } from "@/components/cart-provider"
import { createOrder } from "./actions"

export default function CheckoutPage() {
  const { cartItems, subtotal, clearCart } = useCart()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [orderId, setOrderId] = useState<string>("NT12345")
  const router = useRouter()
  const { toast } = useToast()

  // Form state
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zip: "",
    paymentMethod: "card",
    shippingMethod: "standard",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  if (cartItems.length === 0 && !isComplete) {
    return (
      <div className="container px-4 py-12 mx-auto text-center">
        <h1 className="text-2xl font-bold font-orbitron text-gold">Tu carrito está vacío</h1>
        <p className="mt-4 text-muted-foreground">Necesitas añadir productos a tu carrito antes de proceder al pago.</p>
        <Button asChild className="mt-6 bg-gold hover:bg-gold-light text-black">
          <Link href="/products">Explorar Productos</Link>
        </Button>
      </div>
    )
  }

  if (isComplete) {
    return (
      <div className="container px-4 py-12 mx-auto max-w-md">
        <Card className="text-center tech-card">
          <CardHeader>
            <div className="flex justify-center mb-4">
              <div className="rounded-full bg-gold/20 p-3">
                <ShieldCheck className="h-8 w-8 text-gold" />
              </div>
            </div>
            <CardTitle className="text-2xl font-orbitron text-gold">¡Pedido Confirmado!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>Gracias por tu compra. Tu pedido ha sido confirmado y será enviado pronto.</p>
            <div className="bg-secondary p-4 rounded-lg border border-gold/20">
              <p className="font-medium">Pedido #{orderId}</p>
              <p className="text-sm text-muted-foreground">
                Se ha enviado un correo de confirmación a tu dirección de email.
              </p>
            </div>
          </CardContent>
          <CardFooter className="flex justify-center">
            <Button asChild className="bg-gold hover:bg-gold-light text-black">
              <Link href="/">Volver al Inicio</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validación básica
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.phone ||
      !formData.address ||
      !formData.city ||
      !formData.state ||
      !formData.zip
    ) {
      toast({
        title: "Error de validación",
        description: "Por favor, completa todos los campos obligatorios.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Preparar los datos para el servidor
      const checkoutData = {
        ...formData,
        cartItems: cartItems.map((item) => ({
          id: item.id,
          name: item.name,
          price: Number(item.price),
          quantity: item.quantity || 1,
        })),
        subtotal,
      }

      // Llamar a la acción del servidor
      const result = await createOrder(checkoutData)

      if (result.success) {
        // Actualizar el ID del pedido si está disponible
        if (result.orderId) {
          setOrderId(result.orderId.toString())
        }

        // Limpiar el carrito y mostrar la confirmación
        clearCart()
        setIsComplete(true)
      } else {
        toast({
          title: "Error",
          description: result.error || "Ha ocurrido un error al procesar tu pedido.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error al procesar el pedido:", error)
      toast({
        title: "Error",
        description: "Ha ocurrido un error al procesar tu pedido. Por favor, inténtalo de nuevo.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container px-4 py-12 mx-auto">
      <div className="flex items-center mb-8">
        <Button variant="ghost" size="sm" asChild className="text-gold hover:text-gold-light">
          <Link href="/cart">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Volver al Carrito
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h1 className="text-2xl font-bold font-orbitron text-gold mb-6">Finalizar Compra</h1>

          <form onSubmit={handleSubmit}>
            <div className="space-y-8">
              <div>
                <h2 className="text-lg font-medium text-gold mb-4">Información de Contacto</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Nombre</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="bg-secondary border-gold/30 focus-visible:ring-gold"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Apellido</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="bg-secondary border-gold/30 focus-visible:ring-gold"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="bg-secondary border-gold/30 focus-visible:ring-gold"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Teléfono</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="bg-secondary border-gold/30 focus-visible:ring-gold"
                      required
                    />
                  </div>
                </div>
              </div>

              <Separator className="bg-gold/20" />

              <div>
                <h2 className="text-lg font-medium text-gold mb-4">Dirección de Envío</h2>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="address">Dirección</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="bg-secondary border-gold/30 focus-visible:ring-gold"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="apartment">Apartamento, suite, etc. (opcional)</Label>
                    <Input
                      id="apartment"
                      name="apartment"
                      value={formData.apartment}
                      onChange={handleInputChange}
                      className="bg-secondary border-gold/30 focus-visible:ring-gold"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">Ciudad</Label>
                      <Input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="bg-secondary border-gold/30 focus-visible:ring-gold"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">Estado/Provincia</Label>
                      <Select value={formData.state} onValueChange={(value) => handleSelectChange("state", value)}>
                        <SelectTrigger className="bg-secondary border-gold/30 focus:ring-gold">
                          <SelectValue placeholder="Seleccionar" />
                        </SelectTrigger>
                        <SelectContent className="bg-background border-gold/30">
                          <SelectItem value="ca">California</SelectItem>
                          <SelectItem value="ny">Nueva York</SelectItem>
                          <SelectItem value="tx">Texas</SelectItem>
                          <SelectItem value="fl">Florida</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zip">Código Postal</Label>
                      <Input
                        id="zip"
                        name="zip"
                        value={formData.zip}
                        onChange={handleInputChange}
                        className="bg-secondary border-gold/30 focus-visible:ring-gold"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              <Separator className="bg-gold/20" />

              <div>
                <h2 className="text-lg font-medium text-gold mb-4">Método de Pago</h2>
                <Tabs
                  defaultValue="card"
                  value={formData.paymentMethod}
                  onValueChange={(value) => handleSelectChange("paymentMethod", value)}
                >
                  <TabsList className="grid w-full grid-cols-3 bg-secondary">
                    <TabsTrigger value="card" className="data-[state=active]:text-gold">
                      Tarjeta de Crédito
                    </TabsTrigger>
                    <TabsTrigger value="paypal" className="data-[state=active]:text-gold">
                      PayPal
                    </TabsTrigger>
                    <TabsTrigger value="transfer" className="data-[state=active]:text-gold">
                      Transferencia
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="card" className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <Label htmlFor="cardName">Nombre en la Tarjeta</Label>
                      <Input id="cardName" className="bg-secondary border-gold/30 focus-visible:ring-gold" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Número de Tarjeta</Label>
                      <div className="relative">
                        <Input
                          id="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          className="bg-secondary border-gold/30 focus-visible:ring-gold"
                          required
                        />
                        <CreditCard className="absolute right-3 top-2.5 h-5 w-5 text-muted-foreground" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiry">Fecha de Expiración</Label>
                        <Input
                          id="expiry"
                          placeholder="MM/AA"
                          className="bg-secondary border-gold/30 focus-visible:ring-gold"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvc">CVC</Label>
                        <Input
                          id="cvc"
                          placeholder="123"
                          className="bg-secondary border-gold/30 focus-visible:ring-gold"
                          required
                        />
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="paypal" className="pt-4">
                    <div className="flex flex-col items-center justify-center py-8 text-center">
                      <p className="mb-4 text-muted-foreground">
                        Serás redirigido a PayPal para completar tu compra de forma segura.
                      </p>
                      <Button type="button" className="w-full bg-gold hover:bg-gold-light text-black">
                        Continuar con PayPal
                      </Button>
                    </div>
                  </TabsContent>
                  <TabsContent value="transfer" className="pt-4">
                    <div className="flex flex-col space-y-4">
                      <div className="bg-secondary p-4 rounded-lg border border-gold/20">
                        <h3 className="font-medium text-gold mb-2">Transferencia Bancaria</h3>
                        <p className="text-sm text-muted-foreground">
                          Realiza una transferencia a nuestra cuenta bancaria. Tu pedido será procesado una vez
                          confirmado el pago.
                        </p>
                      </div>
                      <div className="bg-secondary p-4 rounded-lg border border-gold/20">
                        <h3 className="font-medium text-gold mb-2">Datos Bancarios</h3>
                        <p className="text-sm">Banco: NexTech Bank</p>
                        <p className="text-sm">Cuenta: 1234-5678-9012-3456</p>
                        <p className="text-sm">Titular: NexTech Components S.A.</p>
                        <p className="text-sm">Referencia: Tu número de pedido</p>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

              <Separator className="bg-gold/20" />

              <div>
                <h2 className="text-lg font-medium text-gold mb-4">Método de Envío</h2>
                <RadioGroup
                  defaultValue="standard"
                  value={formData.shippingMethod}
                  onValueChange={(value) => handleSelectChange("shippingMethod", value)}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-3 space-y-0">
                    <RadioGroupItem value="standard" id="standard" className="border-gold text-gold" />
                    <Label htmlFor="standard" className="flex-1">
                      <div className="flex justify-between">
                        <span>Envío Estándar</span>
                        <span>Gratis</span>
                      </div>
                      <span className="text-sm text-muted-foreground">Entrega en 3-5 días hábiles</span>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 space-y-0">
                    <RadioGroupItem value="express" id="express" className="border-gold text-gold" />
                    <Label htmlFor="express" className="flex-1">
                      <div className="flex justify-between">
                        <span>Envío Express</span>
                        <span>$9.99</span>
                      </div>
                      <span className="text-sm text-muted-foreground">Entrega en 1-2 días hábiles</span>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="lg:hidden">
                <OrderSummary cartItems={cartItems} subtotal={subtotal} />
              </div>

              <div className="flex justify-end">
                <Button
                  type="submit"
                  size="lg"
                  className="bg-gold hover:bg-gold-light text-black"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Procesando..." : "Finalizar Compra"}
                </Button>
              </div>
            </div>
          </form>
        </div>

        <div className="hidden lg:block">
          <OrderSummary cartItems={cartItems} subtotal={subtotal} />
        </div>
      </div>
    </div>
  )
}

function OrderSummary({ cartItems, subtotal }) {
  return (
    <Card className="tech-card">
      <CardHeader>
        <CardTitle className="text-gold font-orbitron">Resumen del Pedido</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {cartItems.map((item) => (
            <div key={item.id} className="flex justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{item.quantity || 1} ×</span>
                <span className="text-sm">{item.name}</span>
              </div>
              <span className="text-sm font-medium">${(item.price * (item.quantity || 1)).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <Separator className="bg-gold/20" />
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Envío</span>
          <span>Gratis</span>
        </div>
        <div className="flex justify-between">
          <span>Impuestos</span>
          <span>Calculado al finalizar</span>
        </div>
        <Separator className="bg-gold/20" />
        <div className="flex justify-between font-bold">
          <span>Total</span>
          <span className="text-gold">${subtotal.toFixed(2)}</span>
        </div>
      </CardContent>
    </Card>
  )
}
