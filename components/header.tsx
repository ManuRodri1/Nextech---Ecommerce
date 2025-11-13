"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Menu, Search, ShoppingCart, User, X, Linkedin, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useCart } from "@/components/cart-provider"

export function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const { cartItems } = useCart()
  const cartItemCount = cartItems.length

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gold/20 bg-background">
      <div className="container flex h-16 items-center px-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden text-gold">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] sm:w-[400px] bg-background border-r border-gold/20">
            <nav className="flex flex-col gap-4 mt-8">
              <Link href="/" className="text-lg font-medium hover:text-gold">
                Inicio
              </Link>
              <Link href="/products" className="text-lg font-medium hover:text-gold">
                Productos
              </Link>
              <Link href="/about" className="text-lg font-medium hover:text-gold">
                Sobre nosotros
              </Link>
              <Link href="/contact" className="text-lg font-medium hover:text-gold">
                Atención al Cliente
              </Link>
              <div className="flex gap-4 mt-4">
                <Link
                  href="https://www.linkedin.com/in/josé-manuel-de-jesús-rodríguez-5a0981177/"
                  target="_blank"
                  className="text-gold hover:text-gold-light"
                >
                  <Linkedin className="h-5 w-5" />
                </Link>
                <Link
                  href="https://www.instagram.com/manurodri_1/"
                  target="_blank"
                  className="text-gold hover:text-gold-light"
                >
                  <Instagram className="h-5 w-5" />
                </Link>
              </div>
            </nav>
          </SheetContent>
        </Sheet>

        <Link href="/" className="mx-auto flex items-center gap-3 justify-center">
          <Image src="/logo.png" alt="NexTech Components Logo" width={60} height={60} />
          <span className="text-2xl font-bold font-orbitron text-gold">NexTech</span>
        </Link>

        <nav className="mx-6 hidden md:flex items-center gap-6 text-sm">
          <Link href="/" className="font-medium transition-colors hover:text-gold">
            Inicio
          </Link>
          <Link href="/products" className="font-medium transition-colors hover:text-gold">
            Productos
          </Link>
          <Link href="/about" className="font-medium transition-colors hover:text-gold">
            Sobre nosotros
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="https://www.linkedin.com/in/josé-manuel-de-jesús-rodríguez-5a0981177/"
              target="_blank"
              className="text-gold hover:text-gold-light"
            >
              <Linkedin className="h-4 w-4" />
            </Link>
            <Link
              href="https://www.instagram.com/manurodri_1/"
              target="_blank"
              className="text-gold hover:text-gold-light"
            >
              <Instagram className="h-4 w-4" />
            </Link>
          </div>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {isSearchOpen ? (
            <div className="relative flex items-center">
              <Input
                type="search"
                placeholder="Buscar componentes..."
                className="w-[200px] md:w-[300px] bg-secondary border-gold/30 focus-visible:ring-gold"
                autoFocus
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-0 text-gold"
                onClick={() => setIsSearchOpen(false)}
              >
                <X className="h-4 w-4" />
                <span className="sr-only">Cerrar búsqueda</span>
              </Button>
            </div>
          ) : (
            <Button
              variant="ghost"
              size="icon"
              className="text-gold hover:text-gold-light"
              onClick={() => setIsSearchOpen(true)}
            >
              <Search className="h-5 w-5" />
              <span className="sr-only">Buscar</span>
            </Button>
          )}

          <Button variant="ghost" size="icon" className="text-gold hover:text-gold-light">
            <User className="h-5 w-5" />
            <span className="sr-only">Iniciar sesión</span>
          </Button>

          <Link href="/cart">
            <Button variant="ghost" size="icon" className="relative text-gold hover:text-gold-light">
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] font-medium text-black">
                  {cartItemCount}
                </span>
              )}
              <span className="sr-only">Carrito</span>
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
