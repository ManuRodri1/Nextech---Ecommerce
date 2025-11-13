import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Cpu, Shield, Award, Users } from "lucide-react"
import { Linkedin, Instagram } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="container px-4 py-12 mx-auto">
      <div className="flex flex-col items-center text-center space-y-2 mb-12">
        <h1 className="text-3xl font-bold tracking-tight font-orbitron text-gold">Sobre Nosotros</h1>
        <p className="text-muted-foreground max-w-[600px]">
          Conoce más sobre NexTech Components y nuestra misión de ofrecer los mejores componentes para PC.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-2xl font-bold font-orbitron text-gold mb-4">Nuestra Historia</h2>
          <p className="text-muted-foreground mb-4">
            NexTech Components nació de la pasión por la tecnología y la necesidad de ofrecer componentes de alta
            calidad a precios accesibles. Fundada por el Ing. José Manuel De Jesús Rodríguez, nuestra empresa ha crecido
            hasta convertirse en un referente en el mercado de componentes para PC.
          </p>
          <p className="text-muted-foreground mb-4">
            Desde nuestros inicios, nos hemos comprometido con la excelencia y la satisfacción del cliente, ofreciendo
            solo productos de las mejores marcas y con garantía de calidad.
          </p>
          <p className="text-muted-foreground">
            Hoy, seguimos innovando y expandiendo nuestra oferta para satisfacer las necesidades de gamers,
            profesionales y entusiastas de la tecnología.
          </p>
        </div>
        <div className="relative h-[300px] md:h-full rounded-lg overflow-hidden">
          <Image src="/images/kit-combo.png" alt="NexTech Components Setup" fill className="object-cover" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <Card className="tech-card">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="bg-gold/20 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
              <Cpu className="h-8 w-8 text-gold" />
            </div>
            <h3 className="text-lg font-bold text-gold mb-2">Tecnología de Punta</h3>
            <p className="text-sm text-muted-foreground">
              Ofrecemos los componentes más avanzados del mercado, siempre a la vanguardia de la innovación.
            </p>
          </CardContent>
        </Card>
        <Card className="tech-card">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="bg-gold/20 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
              <Shield className="h-8 w-8 text-gold" />
            </div>
            <h3 className="text-lg font-bold text-gold mb-2">Garantía de Calidad</h3>
            <p className="text-sm text-muted-foreground">
              Todos nuestros productos cuentan con garantía y son rigurosamente probados antes de su venta.
            </p>
          </CardContent>
        </Card>
        <Card className="tech-card">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="bg-gold/20 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
              <Award className="h-8 w-8 text-gold" />
            </div>
            <h3 className="text-lg font-bold text-gold mb-2">Excelencia en Servicio</h3>
            <p className="text-sm text-muted-foreground">
              Nuestro equipo de expertos está siempre disponible para asesorarte en tus compras y resolver tus dudas.
            </p>
          </CardContent>
        </Card>
        <Card className="tech-card">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="bg-gold/20 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
              <Users className="h-8 w-8 text-gold" />
            </div>
            <h3 className="text-lg font-bold text-gold mb-2">Comunidad</h3>
            <p className="text-sm text-muted-foreground">
              Formamos parte de una comunidad apasionada por la tecnología y el gaming, compartiendo conocimientos y
              experiencias.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="text-center mb-16">
        <h2 className="text-2xl font-bold font-orbitron text-gold mb-4">Nuestro Fundador</h2>
        <div className="max-w-md mx-auto">
          <p className="text-muted-foreground mb-4">
            El Ing. José Manuel De Jesús Rodríguez fundó NexTech Components con la visión de democratizar el acceso a
            componentes de alta calidad para todos los entusiastas de la tecnología.
          </p>
          <p className="text-muted-foreground">
            Su experiencia y pasión por la innovación continúan guiando a nuestra empresa hacia nuevos horizontes.
          </p>
          <div className="flex justify-center mt-4 space-x-4">
            <a
              href="https://www.linkedin.com/in/josé-manuel-de-jesús-rodríguez-5a0981177/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-light"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="https://www.instagram.com/manurodri_1/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-light"
            >
              <Instagram className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
