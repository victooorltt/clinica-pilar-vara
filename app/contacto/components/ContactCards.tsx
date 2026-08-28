import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Calendar, AlertCircle } from "lucide-react";

export default function ContactCards() {
  return (
    <div className="space-y-6">
      {/* Card 1: Direct Telephones with Click-to-Call */}
      <div className="bg-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-xs transition-all hover:border-gray-300">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-[#0a0a0a]">
            <Phone className="w-5 h-5 stroke-[1.75]" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#0a0a0a]">
              Teléfonos de Atención
            </h3>
            <p className="text-xs text-neutral-500">
              Líneas directas con recepción y urgencias
            </p>
          </div>
        </div>

        <p className="text-sm text-neutral-600 mb-5 leading-relaxed">
          Comunícate con nuestro equipo para concertar tu primera cita, resolver dudas o solicitar atención de urgencia.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href="tel:985272813"
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-medium transition-colors group"
          >
            <Phone className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
            <span>985 27 28 13</span>
          </a>

          <a
            href="tel:608913366"
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-sm font-medium border border-gray-200/60 transition-colors group"
          >
            <Phone className="w-4 h-4 text-neutral-500 group-hover:text-neutral-900 transition-colors" />
            <span>608 91 33 66</span>
          </a>
        </div>
      </div>

      {/* Card 2: Email */}
      <div className="bg-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-xs transition-all hover:border-gray-300">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-[#0a0a0a]">
            <Mail className="w-5 h-5 stroke-[1.75]" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#0a0a0a]">
              Correo Electrónico
            </h3>
            <p className="text-xs text-neutral-500">
              Consultas médicas y envío de informes
            </p>
          </div>
        </div>

        <p className="text-sm text-neutral-600 mb-4 leading-relaxed">
          Envíanos radiografías previas, informes odontológicos o tus preguntas clínicas por correo electrónico:
        </p>

        <a
          href="mailto:pilarvaraparra@gmail.com"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0a0a0a] hover:underline break-all"
        >
          <Mail className="w-4 h-4 text-neutral-500 shrink-0" />
          <span>pilarvaraparra@gmail.com</span>
        </a>
      </div>

      {/* Card 3: Address & Clinic location */}
      <div className="bg-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-xs transition-all hover:border-gray-300">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-[#0a0a0a]">
            <MapPin className="w-5 h-5 stroke-[1.75]" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#0a0a0a]">
              Ubicación en Oviedo
            </h3>
            <p className="text-xs text-neutral-500">
              Avenida de Colón 16, 3º, 33013 Oviedo, Asturias
            </p>
          </div>
        </div>

        <p className="text-sm text-neutral-600 leading-relaxed mb-4">
          Ubicada en una de las arterias más céntricas y accesibles de Oviedo, a solo unos minutos a pie de la Calle Uría, Plaza de América y la estación de tren.
        </p>

        <a
          href="https://maps.google.com/?q=Avenida+de+Colón+16+Oviedo+Asturias"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 hover:text-black underline underline-offset-4"
        >
          <span>Abrir ubicación en Google Maps</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>

      {/* Card 4: Detailed Clinic Hours & Urgencias */}
      <div className="bg-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-xs transition-all hover:border-gray-300">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-[#0a0a0a]">
            <Clock className="w-5 h-5 stroke-[1.75]" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#0a0a0a]">
              Horarios Detallados
            </h3>
            <p className="text-xs text-neutral-500">
              Atención ordinaria y servicio de urgencias
            </p>
          </div>
        </div>

        <div className="space-y-3 text-xs sm:text-sm">
          {/* Lunes a Jueves */}
          <div className="flex items-start justify-between py-2 border-b border-gray-100">
            <div>
              <span className="font-medium text-neutral-900 block">Lunes a Jueves</span>
              <span className="text-xs text-neutral-500">Jornada completa con cita</span>
            </div>
            <div className="text-right">
              <span className="font-semibold text-neutral-900 block">9:30 – 13:30</span>
              <span className="font-semibold text-neutral-900 block">16:00 – 20:00</span>
            </div>
          </div>

          {/* Viernes */}
          <div className="flex items-start justify-between py-2 border-b border-gray-100">
            <div>
              <span className="font-medium text-neutral-900 block">Viernes</span>
              <span className="text-xs text-neutral-500">Tardes cerradas para ordinarias</span>
            </div>
            <div className="text-right">
              <span className="font-semibold text-neutral-900 block">9:30 – 13:30</span>
              <span className="text-xs text-neutral-500">Tarde cerrado</span>
            </div>
          </div>

          {/* Fines de semana */}
          <div className="flex items-start justify-between py-2">
            <div>
              <span className="font-medium text-neutral-900 block">Sábados y Domingos</span>
              <span className="text-xs text-neutral-500">Guardia médica de urgencia</span>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-1 font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded text-xs">
                <AlertCircle className="w-3 h-3" />
                <span>Cita previa</span>
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <Link
            href="/urgencias"
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-900 hover:text-black transition-colors"
          >
            <span>Ver protocolo de atención de urgencias dentales</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
