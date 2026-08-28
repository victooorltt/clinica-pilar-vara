import { 
  MapPin, 
  Car, 
  Bus, 
  Navigation, 
  ExternalLink, 
  Building2, 
  Check, 
  Phone,
  Clock
} from "lucide-react";

export default function LocationDirections() {
  return (
    <section className="py-16 lg:py-24 bg-white border-b border-[#e5e7eb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-xs font-semibold text-neutral-800 uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-neutral-600" />
            <span>Acceso Inmediato en el Centro de Oviedo</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0a0a0a]">
            Ubicación y cómo llegar en una urgencia
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed">
            Situados estratégicamente en el corazón de Oviedo, con fácil acceso tanto en vehículo privado como en transporte público y tren.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Address & Key Info Card */}
          <div className="lg:col-span-5 rounded-2xl bg-neutral-50/80 border border-[#e5e7eb] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Dirección de la Consulta
                </span>
                <h3 className="text-2xl font-bold text-[#0a0a0a] tracking-tight mt-1">
                  Avenida de Colón 16, 3º
                </h3>
                <p className="text-sm font-medium text-neutral-600">
                  33013 Oviedo, Asturias (España)
                </p>
              </div>

              {/* Badges / Accessibility */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-2.5 text-xs text-neutral-700">
                  <div className="w-5 h-5 rounded-full bg-neutral-200/80 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#0a0a0a]" />
                  </div>
                  <span>
                    <strong>Edificio accesible:</strong> Dispone de ascensor amplio apto para sillas de ruedas, personas con movilidad reducida o pacientes con traumatismos.
                  </span>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-neutral-700">
                  <div className="w-5 h-5 rounded-full bg-neutral-200/80 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#0a0a0a]" />
                  </div>
                  <span>
                    <strong>Identificación:</strong> 3ª planta, timbre directo Clínica Médico-Dental Pilar Vara.
                  </span>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-neutral-700">
                  <div className="w-5 h-5 rounded-full bg-neutral-200/80 flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-3 h-3 text-[#0a0a0a]" />
                  </div>
                  <span>
                    <strong>Aviso telefónico previo imprescindible</strong> para apertura de instalaciones fuera de horario ordinario.
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-neutral-200/80">
              <a
                href="https://maps.google.com/?q=Avenida+de+Colon+16+33013+Oviedo"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0a0a0a] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors shadow-xs"
              >
                <Navigation className="w-4 h-4" />
                <span>Abrir en Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>

              <a
                href="tel:985272813"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#e5e7eb] text-[#0a0a0a] text-sm font-semibold hover:bg-neutral-100 transition-colors"
              >
                <Phone className="w-4 h-4 text-neutral-600" />
                <span>Llamar antes de salir: 985 27 28 13</span>
              </a>
            </div>
          </div>

          {/* Right Column: Transport & Parking Options */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Driving & Parking */}
            <div className="rounded-2xl bg-white border border-[#e5e7eb] p-6 sm:p-7 shadow-xs space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-neutral-100 border border-neutral-200 flex items-center justify-center text-[#0a0a0a] shrink-0">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#0a0a0a]">En Coche &amp; Parkings Cercanos</h4>
                  <p className="text-xs text-neutral-500">Acceso rápido desde el centro neurálgico de Oviedo</p>
                </div>
              </div>

              <p className="text-sm text-neutral-600 leading-relaxed">
                Recomendamos no demorarse buscando aparcamiento en superficie en situaciones de urgencia. Tienes varios parkings públicos subterráneos a menos de 3 minutos a pie:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                  <span className="text-[11px] font-bold uppercase text-neutral-500">Parking Salesas</span>
                  <p className="text-xs font-semibold text-[#0a0a0a] mt-0.5">C/ General Elorza</p>
                  <p className="text-[11px] text-neutral-500 mt-1">A 2 minutos a pie</p>
                </div>

                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                  <span className="text-[11px] font-bold uppercase text-neutral-500">Parking Calle Uría</span>
                  <p className="text-xs font-semibold text-[#0a0a0a] mt-0.5">Eje Comercial</p>
                  <p className="text-[11px] text-neutral-500 mt-1">A 3 minutos a pie</p>
                </div>

                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100">
                  <span className="text-[11px] font-bold uppercase text-neutral-500">Parking RENFE Uría</span>
                  <p className="text-xs font-semibold text-[#0a0a0a] mt-0.5">Estación Central</p>
                  <p className="text-[11px] text-neutral-500 mt-1">A 4 minutos a pie</p>
                </div>
              </div>
            </div>

            {/* Public Transit */}
            <div className="rounded-2xl bg-white border border-[#e5e7eb] p-6 sm:p-7 shadow-xs space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-neutral-100 border border-neutral-200 flex items-center justify-center text-[#0a0a0a] shrink-0">
                  <Bus className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#0a0a0a]">Transporte Público &amp; Tren</h4>
                  <p className="text-xs text-neutral-500">Conexión directa con todas las líneas urbanas y regionales</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 text-sm text-neutral-600">
                <div className="space-y-1">
                  <p className="font-semibold text-[#0a0a0a] text-xs uppercase tracking-wider">
                    Autobuses Urbanos TUA
                  </p>
                  <p className="text-xs leading-relaxed">
                    Líneas <strong>A, C, D, H y J</strong> con paradas inmediatas en Plaza de América, Avenida de Galicia y Calle Uría (a menos de 100 metros del portal).
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="font-semibold text-[#0a0a0a] text-xs uppercase tracking-wider">
                    Ferrocarril y Cercanías
                  </p>
                  <p className="text-xs leading-relaxed">
                    Estación central de trenes de Oviedo (Renfe y FEVE) a 400 metros en línea recta bajando por Calle Uría.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center gap-3 text-xs text-neutral-600">
                <Building2 className="w-4 h-4 text-neutral-700 shrink-0" />
                <span>
                  Parada de taxis permanente situada a 50 metros en Calle Uría y Plaza de la Escandalera.
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
