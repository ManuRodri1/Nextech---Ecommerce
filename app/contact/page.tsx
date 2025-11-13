import { Phone, MapPin, Mail } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ContactPage() {
  return (
    <div className="container px-4 py-12 mx-auto">
      <div className="flex flex-col items-center text-center space-y-2 mb-12">
        <h1 className="text-3xl font-bold tracking-tight font-orbitron text-gold">Atención al Cliente</h1>
        <p className="text-muted-foreground max-w-[600px]">
          Estamos aquí para ayudarte con cualquier consulta o problema que puedas tener.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        <Card className="tech-card">
          <CardHeader className="text-center">
            <div className="mx-auto bg-gold/20 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
              <Phone className="h-8 w-8 text-gold" />
            </div>
            <CardTitle className="text-gold">Teléfono</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-lg">1849-350-5967</p>
            <p className="text-sm text-muted-foreground mt-2">Lunes a Viernes: 9am - 6pm</p>
          </CardContent>
        </Card>

        <Card className="tech-card">
          <CardHeader className="text-center">
            <div className="mx-auto bg-gold/20 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
              <MapPin className="h-8 w-8 text-gold" />
            </div>
            <CardTitle className="text-gold">Ubicación</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-lg">Santo Domingo</p>
            <p className="text-sm text-muted-foreground mt-2">Avenida Independencia No. 5</p>
          </CardContent>
        </Card>

        <Card className="tech-card">
          <CardHeader className="text-center">
            <div className="mx-auto bg-gold/20 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
              <Mail className="h-8 w-8 text-gold" />
            </div>
            <CardTitle className="text-gold">Email</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-lg">soporte@nextech.com</p>
            <p className="text-sm text-muted-foreground mt-2">Respondemos en 24 horas</p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-16 max-w-4xl mx-auto">
        <Card className="tech-card">
          <CardHeader>
            <CardTitle className="text-gold text-center">Horario de Atención</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-medium text-gold mb-2">Días Laborables</h3>
                <p className="text-sm text-muted-foreground">Lunes a Viernes: 9:00 AM - 6:00 PM</p>
                <p className="text-sm text-muted-foreground">Sábados: 9:00 AM - 1:00 PM</p>
              </div>
              <div>
                <h3 className="font-medium text-gold mb-2">Días Festivos</h3>
                <p className="text-sm text-muted-foreground">Cerrado en días festivos nacionales</p>
                <p className="text-sm text-muted-foreground">Consulta nuestro calendario para fechas específicas</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
