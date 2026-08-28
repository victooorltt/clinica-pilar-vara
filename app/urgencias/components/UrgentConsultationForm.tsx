"use client";

import { useState } from "react";
import { 
  Send, 
  Phone, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  ShieldCheck, 
  MessageSquare,
  Sparkles
} from "lucide-react";

export default function UrgentConsultationForm() {
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    email: "",
    tipoUrgencia: "dolor_agudo",
    tiempoInicio: "hoy",
    descripcion: "",
    aceptaPrivacidad: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.nombre.trim()) {
      setErrorMsg("Por favor, introduce tu nombre completo.");
      return;
    }

    if (!formData.telefono.trim()) {
      setErrorMsg("Por favor, introduce un teléfono de contacto.");
      return;
    }

    if (!formData.aceptaPrivacidad) {
      setErrorMsg("Debes aceptar la política de privacidad para enviar la consulta.");
      return;
    }

    setIsSubmitting(true);

    // Simulate clinical triage submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 900);
  };

  return (
    <section className="py-16 lg:py-24 bg-neutral-50/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Urgent Calling Advisory Notice */}
        <div className="mb-10 rounded-2xl bg-amber-50/80 border border-amber-200/80 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-amber-900">
                ¿Tu urgencia es dolor severo, fractura dental o hemorragia?
              </p>
              <p className="text-xs text-amber-800/90 mt-0.5 leading-relaxed">
                No esperes respuesta por formulario. Llámanos de inmediato para preparar el gabinete con prioridad absoluta.
              </p>
            </div>
          </div>
          <a
            href="tel:985272813"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-900 text-white text-xs font-semibold hover:bg-amber-950 transition-colors shrink-0 shadow-2xs"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>985 27 28 13</span>
          </a>
        </div>

        {/* Card Form */}
        <div className="bg-white rounded-3xl border border-[#e5e7eb] p-6 sm:p-10 shadow-xs">
          
          <div className="text-center max-w-xl mx-auto space-y-3 mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-neutral-800 text-xs font-semibold uppercase tracking-wider">
              <MessageSquare className="w-3.5 h-3.5 text-neutral-500" />
              <span>Consulta Rápida No Vital</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a0a0a]">
              ¿No puedes llamar ahora mismo?
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Déjanos tus datos y la descripción del problema. Nuestro equipo médico revisará tu solicitud y te contactará con prioridad.
            </p>
          </div>

          {isSubmitted ? (
            <div className="py-10 px-6 text-center space-y-5 rounded-2xl bg-emerald-50/50 border border-emerald-200/80">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-neutral-900">
                  Solicitud de urgencia recibida correctamente
                </h4>
                <p className="text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                  Hemos registrado tu consulta para <strong className="text-neutral-900">{formData.nombre}</strong>. El equipo médico se pondrá en contacto contigo en el teléfono <strong className="text-neutral-900">{formData.telefono}</strong> con la mayor brevedad posible.
                </p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href="tel:985272813"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0a0a0a] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors shadow-2xs"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Si el dolor aumenta, llama al 985 27 28 13</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      nombre: "",
                      telefono: "",
                      email: "",
                      tipoUrgencia: "dolor_agudo",
                      tiempoInicio: "hoy",
                      descripcion: "",
                      aceptaPrivacidad: false,
                    });
                  }}
                  className="text-xs text-neutral-500 hover:text-neutral-900 underline transition-colors"
                >
                  Enviar otra consulta
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {errorMsg && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-800 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Nombre */}
                <div className="space-y-1.5">
                  <label htmlFor="nombre" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700">
                    Nombre completo <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="nombre"
                    type="text"
                    required
                    placeholder="Ej. Carmen Álvarez"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#e5e7eb] text-sm text-[#0a0a0a] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:border-transparent transition-all"
                  />
                </div>

                {/* Teléfono */}
                <div className="space-y-1.5">
                  <label htmlFor="telefono" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700">
                    Teléfono de contacto prioritario <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="telefono"
                    type="tel"
                    required
                    placeholder="Ej. 600 00 00 00"
                    value={formData.telefono}
                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#e5e7eb] text-sm text-[#0a0a0a] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Tipo de Urgencia */}
                <div className="space-y-1.5">
                  <label htmlFor="tipoUrgencia" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700">
                    Tipo de molestia o urgencia <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="tipoUrgencia"
                    value={formData.tipoUrgencia}
                    onChange={(e) => setFormData({ ...formData, tipoUrgencia: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#e5e7eb] text-sm text-[#0a0a0a] bg-white focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:border-transparent transition-all"
                  >
                    <option value="dolor_agudo">Dolor dental agudo / Flemón / Pulpitis</option>
                    <option value="traumatismo">Diente roto o caído por golpe / Traumatismo</option>
                    <option value="sangrado">Sangrado persistente / Hemorragia</option>
                    <option value="ortodoncia_protesis">Problema con ortodoncia o prótesis despegada</option>
                    <option value="otro">Otra consulta clínica urgente</option>
                  </select>
                </div>

                {/* Tiempo de inicio */}
                <div className="space-y-1.5">
                  <label htmlFor="tiempoInicio" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700">
                    ¿Cuándo comenzó el síntoma?
                  </label>
                  <select
                    id="tiempoInicio"
                    value={formData.tiempoInicio}
                    onChange={(e) => setFormData({ ...formData, tiempoInicio: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#e5e7eb] text-sm text-[#0a0a0a] bg-white focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:border-transparent transition-all"
                  >
                    <option value="menos_6h">Hace menos de 6 horas</option>
                    <option value="hoy">Hoy a lo largo del día</option>
                    <option value="24_48h">Hace 24-48 horas</option>
                    <option value="varios_dias">Lleva varios días empeorando</option>
                  </select>
                </div>
              </div>

              {/* Mensaje descriptivo */}
              <div className="space-y-1.5">
                <label htmlFor="descripcion" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700">
                  Descripción de los síntomas o situación actual
                </label>
                <textarea
                  id="descripcion"
                  rows={4}
                  placeholder="Describe brevemente qué sientes: localización del dolor, si hay inflamación visible, si has tomado algún calmante o cómo ocurrió el accidente..."
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#e5e7eb] text-sm text-[#0a0a0a] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:border-transparent transition-all resize-none"
                />
              </div>

              {/* Consentimiento RGPD */}
              <div className="flex items-start gap-3 pt-1">
                <input
                  id="aceptaPrivacidad"
                  type="checkbox"
                  checked={formData.aceptaPrivacidad}
                  onChange={(e) => setFormData({ ...formData, aceptaPrivacidad: e.target.checked })}
                  className="mt-0.5 h-4 w-4 rounded border-[#e5e7eb] text-neutral-900 focus:ring-neutral-500"
                />
                <label htmlFor="aceptaPrivacidad" className="text-xs text-neutral-600 leading-relaxed cursor-pointer">
                  He leído y acepto la política de protección de datos sanitarios. Mis datos serán utilizados exclusivamente para gestionar la consulta de urgencia por parte del equipo facultativo de Clínica Pilar Vara.
                </label>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#0a0a0a] text-white text-sm font-semibold hover:bg-neutral-800 active:scale-[0.99] disabled:opacity-50 transition-all shadow-xs"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Transmitiendo solicitud urgente...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Enviar Consulta de Urgencia</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-[11px] text-center text-neutral-500 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-neutral-600" />
                <span>Tratamiento de datos conforme al RGPD y secreto médico profesional.</span>
              </p>

            </form>
          )}

        </div>

      </div>
    </section>
  );
}
