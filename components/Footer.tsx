import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, AlertCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#fafafa] border-t border-gray-100 text-neutral-600 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: Brand & Tagline - Strictly logo image ONLY without extra text brand names */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block transition-opacity hover:opacity-90"
              aria-label="Clínica Médico-Dental Pilar Vara"
            >
              <Image
                src="/logo.webp"
                alt="Clínica Médico-Dental Pilar Vara"
                width={180}
                height={45}
                className="h-10 w-auto object-contain mb-4"
              />
            </Link>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal">
              Integración de Medicina y Odontología avanzada en Oviedo. Dirigida
              por la Dra. Pilar Vara (Doctora en Medicina y Cirugía y
              Odontóloga).
            </p>
          </div>

          {/* Column 2: Especialidades */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0a0a0a]">
              Especialidades
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/tratamientos#implantes"
                  className="text-neutral-600 hover:text-[#0a0a0a] transition-colors"
                >
                  Implantes Dentales
                </Link>
              </li>
              <li>
                <Link
                  href="/tratamientos#ortodoncia"
                  className="text-neutral-600 hover:text-[#0a0a0a] transition-colors"
                >
                  Ortodoncia Invisible
                </Link>
              </li>
              <li>
                <Link
                  href="/tratamientos#estetica"
                  className="text-neutral-600 hover:text-[#0a0a0a] transition-colors"
                >
                  Estética Dental
                </Link>
              </li>
              <li>
                <Link
                  href="/tratamientos#conservadora"
                  className="text-neutral-600 hover:text-[#0a0a0a] transition-colors"
                >
                  Odontología Conservadora
                </Link>
              </li>
              <li>
                <Link
                  href="/tratamientos#periodoncia"
                  className="text-neutral-600 hover:text-[#0a0a0a] transition-colors"
                >
                  Periodoncia
                </Link>
              </li>
              <li>
                <Link
                  href="/tratamientos#rehabilitacion"
                  className="text-neutral-600 hover:text-[#0a0a0a] transition-colors"
                >
                  Rehabilitación Dental
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Urgencias & Contacto */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0a0a0a]">
              Urgencias &amp; Contacto
            </h3>
            <div className="space-y-2.5 text-xs text-neutral-600">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-neutral-400 mt-0.5 shrink-0" />
                <span>Avenida de Colón 16, 3º, 33013 Oviedo</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-neutral-400 shrink-0" />
                <div className="space-x-1.5">
                  <a
                    href="tel:985272813"
                    className="hover:text-[#0a0a0a] font-medium transition-colors"
                  >
                    985 27 28 13
                  </a>
                  <span>/</span>
                  <a
                    href="tel:608913366"
                    className="hover:text-[#0a0a0a] font-medium transition-colors"
                  >
                    608 91 33 66
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-neutral-400 shrink-0" />
                <a
                  href="mailto:pilarvaraparra@gmail.com"
                  className="hover:text-[#0a0a0a] transition-colors break-all"
                >
                  pilarvaraparra@gmail.com
                </a>
              </div>
              <div className="pt-1">
                <Link
                  href="/urgencias"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-900 hover:text-black transition-colors"
                >
                  <AlertCircle className="w-3.5 h-3.5 text-neutral-500" />
                  <span>Atención de urgencias en fines de semana</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Column 4: Horario y Enlaces */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0a0a0a]">
              Horario &amp; Enlaces
            </h3>
            <div className="space-y-2 text-xs text-neutral-600">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-neutral-400 mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-[#0a0a0a]">Lunes a Viernes</p>
                  <p className="mt-0.5 text-neutral-500">Con cita previa</p>
                </div>
              </div>
            </div>
            <ul className="space-y-2 text-xs pt-1">
              <li>
                <Link
                  href="/"
                  className="text-neutral-600 hover:text-[#0a0a0a] transition-colors"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/tratamientos"
                  className="text-neutral-600 hover:text-[#0a0a0a] transition-colors"
                >
                  Tratamientos
                </Link>
              </li>
              <li>
                <Link
                  href="/urgencias"
                  className="text-neutral-600 hover:text-[#0a0a0a] transition-colors"
                >
                  Urgencias Dentales
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-neutral-600 hover:text-[#0a0a0a] transition-colors"
                >
                  Blog Dental
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="text-neutral-600 hover:text-[#0a0a0a] transition-colors"
                >
                  Contacto &amp; Cita
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="mt-12 pt-8 border-t border-gray-200/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© 2026 Clínica Médico-Dental Pilar Vara. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <Link
              href="/contacto"
              className="hover:text-[#0a0a0a] transition-colors"
            >
              Contacto
            </Link>
            <span className="text-gray-300">·</span>
            <Link
              href="/urgencias"
              className="hover:text-[#0a0a0a] transition-colors"
            >
              Urgencias
            </Link>
            <span className="text-gray-300">·</span>
            <Link
              href="/blog"
              className="hover:text-[#0a0a0a] transition-colors"
            >
              Blog
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
