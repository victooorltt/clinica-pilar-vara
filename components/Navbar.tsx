"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Calendar } from "lucide-react";

interface NavLink {
  name: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { name: "Inicio", href: "/" },
  { name: "Tratamientos", href: "/tratamientos" },
  { name: "Urgencias", href: "/urgencias" },
  { name: "Blog Dental", href: "/blog" },
  { name: "Contacto", href: "/contacto" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const closeDrawer = () => setIsOpen(false);

  // Close mobile drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/90 border-b border-gray-100/90 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Brand container: ONLY the logo image, strictly no text alongside or beneath */}
          <Link
            href="/"
            onClick={closeDrawer}
            className="flex items-center transition-opacity hover:opacity-90"
            aria-label="Clínica Médico-Dental Pilar Vara"
          >
            <Image
              src="/logo.webp"
              alt="Clínica Médico-Dental Pilar Vara"
              width={170}
              height={42}
              priority
              className="h-9 w-auto object-contain"
            />
          </Link>

          {/* Desktop navigation links */}
          <nav
            className="hidden md:flex items-center gap-1 lg:gap-1.5"
            aria-label="Navegación principal"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-1.5 text-sm font-medium rounded-full transition-all duration-150 ${
                    isActive
                      ? "text-[#0a0a0a] bg-neutral-100 font-semibold"
                      : "text-neutral-600 hover:text-[#0a0a0a] hover:bg-neutral-50"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop quick actions: Phone badge + CTA button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:985272813"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-neutral-800 bg-neutral-50 hover:bg-neutral-100 border border-gray-200/80 transition-colors"
              title="Llamar a la clínica"
            >
              <Phone className="w-3.5 h-3.5 text-neutral-500" />
              <span>985 27 28 13</span>
            </a>

            <Link
              href="/contacto"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium tracking-wide rounded-full bg-[#0a0a0a] text-white hover:bg-neutral-800 transition-all duration-150 shadow-xs active:scale-[0.99]"
            >
              <Calendar className="w-3.5 h-3.5 opacity-80" />
              <span>Pedir Cita</span>
            </Link>
          </div>

          {/* Mobile menu toggle button */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href="tel:985272813"
              aria-label="Llamar a la clínica"
              className="p-2 rounded-full text-neutral-700 hover:text-[#0a0a0a] hover:bg-neutral-100 border border-gray-200/80 transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-controls="mobile-navigation"
              aria-expanded={isOpen}
              aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
              className="p-2 rounded-lg text-neutral-700 hover:text-[#0a0a0a] hover:bg-neutral-100 transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-300"
            >
              {isOpen ? (
                <X className="w-5 h-5 transition-transform" />
              ) : (
                <Menu className="w-5 h-5 transition-transform" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive mobile menu drawer */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-gray-100 bg-white/98 backdrop-blur-xl px-5 pt-3 pb-6 space-y-4 shadow-xl transition-all"
        >
          <nav className="flex flex-col space-y-1" aria-label="Menú móvil">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeDrawer}
                  className={`px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? "text-[#0a0a0a] bg-neutral-100 font-semibold"
                      : "text-neutral-600 hover:text-[#0a0a0a] hover:bg-neutral-50"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-gray-100 space-y-3">
            <Link
              href="/contacto"
              onClick={closeDrawer}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#0a0a0a] text-white text-sm font-medium shadow-sm hover:bg-neutral-800 transition-colors"
            >
              <Calendar className="w-4 h-4 opacity-80" />
              <span>Pedir Cita</span>
            </Link>

            <a
              href="tel:985272813"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-neutral-50 hover:bg-neutral-100 border border-gray-200 text-neutral-800 text-sm font-medium transition-colors"
            >
              <Phone className="w-4 h-4 text-neutral-600" />
              <span>Llamar: 985 27 28 13</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
