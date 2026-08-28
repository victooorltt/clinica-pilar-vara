"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
  acceptPrivacy: boolean;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  interest?: string;
  message?: string;
  acceptPrivacy?: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
    acceptPrivacy: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Por favor, introduce tu nombre completo.";
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = "El nombre debe tener al menos 3 caracteres.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Por favor, introduce tu correo electrónico.";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email.trim())
    ) {
      newErrors.email = "Introduce una dirección de email válida.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Por favor, introduce un teléfono de contacto.";
    } else if (
      !/^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{8,15}$/.test(
        formData.phone.trim().replace(/\s+/g, "")
      )
    ) {
      newErrors.phone = "Introduce un número de teléfono válido (mínimo 9 dígitos).";
    }

    if (!formData.interest) {
      newErrors.interest = "Selecciona el motivo principal de tu consulta.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Por favor, describe brevemente tu consulta o tu caso.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "El mensaje debe tener al menos 10 caracteres.";
    }

    if (!formData.acceptPrivacy) {
      newErrors.acceptPrivacy =
        "Debes aceptar la política de privacidad para continuar.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error on change
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate realistic asynchronous network submission
    try {
      await new Promise((resolve) => setTimeout(resolve, 900));
      setIsSubmitting(false);
      setIsSubmitted(true);
    } catch {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      interest: "",
      message: "",
      acceptPrivacy: false,
    });
    setErrors({});
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200/80 p-8 sm:p-12 text-center shadow-xs transition-all animate-fadeIn">
        <div className="w-16 h-16 bg-neutral-900 text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
          <CheckCircle2 className="w-8 h-8 stroke-[1.75]" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-semibold text-[#0a0a0a] tracking-tight">
          Solicitud recibida correctamente
        </h3>
        <p className="mt-3 text-sm sm:text-base text-neutral-600 max-w-md mx-auto leading-relaxed">
          Gracias, <span className="font-medium text-neutral-900">{formData.fullName}</span>. El equipo médico de la Dra. Pilar Vara revisará tu mensaje y nos pondremos en contacto contigo al teléfono{" "}
          <span className="font-medium text-neutral-900">{formData.phone}</span> en menos de 24 horas laborables.
        </p>

        <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="w-full sm:w-auto px-6 py-2.5 text-sm font-medium rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-colors"
          >
            Enviar otra consulta
          </button>
          <a
            href="tel:985272813"
            className="w-full sm:w-auto px-6 py-2.5 text-sm font-medium rounded-full bg-[#0a0a0a] text-white hover:bg-neutral-800 transition-colors"
          >
            ¿Es urgente? Llama al 985 27 28 13
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-2xl border border-gray-200/80 p-6 sm:p-10 shadow-xs transition-all"
    >
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-neutral-100 text-neutral-700 mb-3">
          <span>Formulario de Contacto</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0a0a0a]">
          Escríbenos directamente
        </h2>
        <p className="mt-2 text-sm text-neutral-500">
          Responderemos con la mayor brevedad. Si se trata de un dolor agudo o urgencia inmediata, te recomendamos llamarnos por teléfono.
        </p>
      </div>

      <div className="space-y-5">
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-medium text-neutral-700 uppercase tracking-wider mb-2"
          >
            Nombre completo <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Ej. María García Fernández"
            className={`w-full px-4 py-3 text-sm rounded-xl border bg-white text-neutral-900 placeholder:text-neutral-400 transition-colors focus:outline-none ${
              errors.fullName
                ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-400"
                : "border-gray-200 focus:border-[#0a0a0a] focus:ring-1 focus:ring-[#0a0a0a]"
            }`}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        {/* Grid: Email & Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-medium text-neutral-700 uppercase tracking-wider mb-2"
            >
              Email de contacto <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="tu@email.com"
              className={`w-full px-4 py-3 text-sm rounded-xl border bg-white text-neutral-900 placeholder:text-neutral-400 transition-colors focus:outline-none ${
                errors.email
                  ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-400"
                  : "border-gray-200 focus:border-[#0a0a0a] focus:ring-1 focus:ring-[#0a0a0a]"
              }`}
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor="phone"
              className="block text-xs font-medium text-neutral-700 uppercase tracking-wider mb-2"
            >
              Teléfono móvil <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="600 000 000"
              className={`w-full px-4 py-3 text-sm rounded-xl border bg-white text-neutral-900 placeholder:text-neutral-400 transition-colors focus:outline-none ${
                errors.phone
                  ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-400"
                  : "border-gray-200 focus:border-[#0a0a0a] focus:ring-1 focus:ring-[#0a0a0a]"
              }`}
            />
            {errors.phone && (
              <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>
        </div>

        {/* Select: Interest */}
        <div>
          <label
            htmlFor="interest"
            className="block text-xs font-medium text-neutral-700 uppercase tracking-wider mb-2"
          >
            ¿Qué te interesa? <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              id="interest"
              name="interest"
              value={formData.interest}
              onChange={handleChange}
              className={`w-full px-4 py-3 text-sm rounded-xl border bg-white text-neutral-900 transition-colors appearance-none cursor-pointer focus:outline-none ${
                errors.interest
                  ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-400"
                  : "border-gray-200 focus:border-[#0a0a0a] focus:ring-1 focus:ring-[#0a0a0a]"
              } ${!formData.interest ? "text-neutral-400" : "text-neutral-900"}`}
            >
              <option value="" disabled>
                Selecciona una opción...
              </option>
              <option value="Urgencias">Urgencias dentales</option>
              <option value="Implantes Dentales">Implantes Dentales &amp; Carga Inmediata</option>
              <option value="Ortodoncia">Ortodoncia Invisible &amp; Alineadores</option>
              <option value="Estética Dental">Estética Dental &amp; Blanqueamiento</option>
              <option value="Consulta General">Consulta General &amp; Revisión Médica</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-neutral-500">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>
          {errors.interest && (
            <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.interest}</span>
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="block text-xs font-medium text-neutral-700 uppercase tracking-wider mb-2"
          >
            Mensaje o detalles de tu caso <span className="text-red-500">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Cuéntanos brevemente tu situación, molestias o dudas que quieras resolver..."
            className={`w-full px-4 py-3 text-sm rounded-xl border bg-white text-neutral-900 placeholder:text-neutral-400 transition-colors resize-y focus:outline-none ${
              errors.message
                ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-400"
                : "border-gray-200 focus:border-[#0a0a0a] focus:ring-1 focus:ring-[#0a0a0a]"
            }`}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        {/* Privacy Policy Checkbox */}
        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="acceptPrivacy"
              checked={formData.acceptPrivacy}
              onChange={handleChange}
              className="mt-1 h-4 w-4 rounded border-gray-300 text-[#0a0a0a] focus:ring-[#0a0a0a] accent-black"
            />
            <span className="text-xs text-neutral-600 leading-relaxed select-none">
              He leído y acepto el tratamiento confidencial y protección de mis datos con fines de atención sanitaria por parte de Clínica Médico-Dental Pilar Vara (RGPD).
            </span>
          </label>
          {errors.acceptPrivacy && (
            <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.acceptPrivacy}</span>
            </p>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-medium rounded-full bg-[#0a0a0a] text-white hover:bg-neutral-800 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-150 shadow-xs active:scale-[0.99]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Enviando mensaje...</span>
              </>
            ) : (
              <>
                <span>Enviar Consulta Médica</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
