import { MapPin, Bus, Train, Car, Navigation, Accessibility } from "lucide-react";

export default function MapAndDirections() {
  return (
    <section className="py-16 sm:py-20 bg-neutral-50/50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-medium bg-white text-neutral-800 border border-gray-200/80 mb-4 shadow-2xs">
            <MapPin className="w-3.5 h-3.5 text-neutral-700" />
            <span>Localización en el Centro de Oviedo</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#0a0a0a]">
            Cómo llegar a la clínica
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-600">
            Avenida de Colón 16, 3º, 33013 Oviedo (Asturias). Una ubicación estratégica y de fácil acceso tanto a pie como en transporte público o vehículo particular.
          </p>
        </div>

        {/* Top Grid: Map Iframe & Key Access Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Map Iframe Column (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-xs relative min-h-[420px] flex flex-col">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-semibold text-neutral-800">
                  Clínica Médico-Dental Pilar Vara · Oviedo
                </span>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Avenida+de+Colón+16+Oviedo+Asturias"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-700 hover:text-black transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Ruta en Google Maps</span>
              </a>
            </div>

            <div className="relative flex-1 w-full min-h-[380px]">
              <iframe
                title="Mapa de localización Clínica Médico-Dental Pilar Vara en Avenida de Colón 16, Oviedo"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2899.8821948332155!2d-5.856942923363363!3d43.36173007111749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd368cfbb1825313%3A0x7d6f51df1ebaa0ce!2sAv.%20de%20Col%C3%B3n%2C%2016%2C%2033013%20Oviedo%2C%20Asturias!5e0!3m2!1ses!2ses!4v1709123456789!5m2!1ses!2ses"
                className="absolute inset-0 w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                aria-label="Mapa de Google Maps de la clínica"
              />
            </div>
          </div>

          {/* Directions Cards Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            {/* Tren */}
            <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-neutral-100 flex items-center justify-center text-[#0a0a0a] shrink-0 mt-0.5">
                  <Train className="w-5 h-5 stroke-[1.75]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#0a0a0a]">
                    En Tren (Renfe Cercanías / AVE / Feve)
                  </h3>
                  <p className="mt-1 text-xs text-neutral-600 leading-relaxed">
                    A tan solo <strong className="text-neutral-900 font-medium">600 metros (7 minutos a pie)</strong> de la Estación del Norte de Oviedo (Calle Uría). Conexión directa y rápida con Gijón, Avilés y Cuencas Mineras.
                  </p>
                </div>
              </div>
            </div>

            {/* Autobús Urbano */}
            <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-neutral-100 flex items-center justify-center text-[#0a0a0a] shrink-0 mt-0.5">
                  <Bus className="w-5 h-5 stroke-[1.75]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#0a0a0a]">
                    Transporte Urbano (TUA)
                  </h3>
                  <p className="mt-1 text-xs text-neutral-600 leading-relaxed">
                    Paradas a escasos 100 metros en Plaza de América y Calle Toreno. Líneas recomendadas de autobús: <span className="font-mono bg-neutral-100 px-1 py-0.5 rounded text-neutral-800">C1</span>, <span className="font-mono bg-neutral-100 px-1 py-0.5 rounded text-neutral-800">C2</span>, <span className="font-mono bg-neutral-100 px-1 py-0.5 rounded text-neutral-800">E1</span>, <span className="font-mono bg-neutral-100 px-1 py-0.5 rounded text-neutral-800">F2</span> y <span className="font-mono bg-neutral-100 px-1 py-0.5 rounded text-neutral-800">H1</span>.
                  </p>
                </div>
              </div>
            </div>

            {/* Parkings Cercanos */}
            <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-neutral-100 flex items-center justify-center text-[#0a0a0a] shrink-0 mt-0.5">
                  <Car className="w-5 h-5 stroke-[1.75]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#0a0a0a]">
                    Aparcamiento / Parkings Recomendados
                  </h3>
                  <ul className="mt-1.5 space-y-1 text-xs text-neutral-600">
                    <li>
                      • <strong className="text-neutral-900 font-medium">Parking Plaza de América:</strong> A 150 metros (2 min a pie).
                    </li>
                    <li>
                      • <strong className="text-neutral-900 font-medium">Parking Longoria Carbajal:</strong> A 350 metros (4 min a pie).
                    </li>
                    <li>
                      • <strong className="text-neutral-900 font-medium">Parking Estación Uría:</strong> A 500 metros (6 min a pie).
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Accesibilidad */}
            <div className="bg-white rounded-2xl border border-gray-200/80 p-4 shadow-xs flex items-center gap-3">
              <Accessibility className="w-5 h-5 text-neutral-500 shrink-0" />
              <p className="text-xs text-neutral-600">
                <strong className="text-neutral-900 font-medium">Accesibilidad universal:</strong> Edificio equipado con rampa de acceso a cota cero y ascensor adaptado para sillas de ruedas o carritos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
