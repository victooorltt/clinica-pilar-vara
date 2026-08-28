import { AlertTriangle, PhoneCall, CalendarClock, ShieldCheck } from "lucide-react";

export default function UrgencyProtocolBanner() {
  return (
    <section className="bg-neutral-50/70 border-b border-[#e5e7eb] py-8 lg:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white border border-[#e5e7eb] p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            
            {/* Left alert and core protocol message */}
            <div className="flex items-start gap-4 max-w-3xl">
              <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/60 flex items-center justify-center shrink-0 text-amber-700">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                    Protocolo de Llegada Obligatorio
                  </span>
                  <span className="text-xs text-neutral-400">·</span>
                  <span className="text-xs text-neutral-500 font-medium">Cita previa requerida</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[#0a0a0a] tracking-tight">
                  Antes de acudir a la clínica: Por favor, llámanos siempre al{" "}
                  <a href="tel:985272813" className="underline decoration-neutral-300 hover:decoration-neutral-800">
                    985 27 28 13
                  </a>{" "}
                  o{" "}
                  <a href="tel:608913366" className="underline decoration-neutral-300 hover:decoration-neutral-800">
                    608 91 33 66
                  </a>{" "}
                  para confirmar disponibilidad y preparar el gabinete para tu llegada.
                </h2>
                <p className="text-sm text-neutral-600 leading-relaxed pt-1">
                  Es imprescindible el contacto previo telefónico antes de acudir a la clínica para coordinar al equipo médico y preparar las instalaciones.
                </p>
              </div>
            </div>

            {/* Right quick call action */}
            <div className="w-full lg:w-auto flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
              <a
                href="tel:985272813"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0a0a0a] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors shadow-xs"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Llamar Fijo: 985 27 28 13</span>
              </a>
              <a
                href="tel:608913366"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#e5e7eb] text-[#0a0a0a] text-sm font-semibold hover:bg-neutral-50 transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-neutral-600" />
                <span>Móvil: 608 91 33 66</span>
              </a>
            </div>

          </div>

          {/* Schedule details grid */}
          <div className="mt-6 pt-6 border-t border-[#e5e7eb] grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-neutral-50/80 border border-neutral-100">
              <CalendarClock className="w-4 h-4 text-neutral-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#0a0a0a]">Fines de Semana</p>
                <p className="text-neutral-600 mt-0.5">
                  Servicio de urgencias disponible previa llamada telefónica para organizar la apertura del gabinete.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-neutral-50/80 border border-neutral-100">
              <CalendarClock className="w-4 h-4 text-neutral-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#0a0a0a]">Viernes Tarde</p>
                <p className="text-neutral-600 mt-0.5">
                  Cerrado para consultas ordinarias, pero atendemos pacientes con urgencia médica con aviso telefónico.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-neutral-50/80 border border-neutral-100">
              <ShieldCheck className="w-4 h-4 text-neutral-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#0a0a0a]">Seguridad y Esterilización</p>
                <p className="text-neutral-600 mt-0.5">
                  Protocolo de desinfección hospitalaria y espacio cardioprotegido listo antes de que cruces la puerta.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
