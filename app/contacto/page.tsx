import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ContactForm from "./components/ContactForm";
import ContactCards from "./components/ContactCards";
import MapAndDirections from "./components/MapAndDirections";
import { ShieldCheck, Clock, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "Contacto y Citas en Oviedo | Clínica Médico-Dental Pilar Vara",
  description:
    "Solicita tu cita o consulta con la Dra. Pilar Vara en Oviedo. Avenida de Colón 16, 3º. Teléfonos: 985 27 28 13 y 608 91 33 66. Atención personalizada y urgencias.",
  alternates: {
    canonical: "https://pilarvara.com/contacto",
  },
  openGraph: {
    title: "Contacto y Cita Previa | Clínica Médico-Dental Pilar Vara Oviedo",
    description:
      "Avenida de Colón 16, Oviedo. Teléfonos 985 27 28 13 y 608 91 33 66. Odontología médica y estética de alta precisión.",
    url: "https://pilarvara.com/contacto",
    images: [
      {
        url: "/images/contacto-hero.webp",
        width: 1200,
        height: 675,
        alt: "Recepción y atención al paciente Clínica Médico-Dental Pilar Vara Oviedo",
      },
    ],
  },
};

export default function ContactoPage() {
  return (
    <div className="w-full">
      {/* Hero Section following Hero Standard */}
      <Hero
        title="Pide tu cita o consúltanos cualquier duda sobre tu salud"
        description="En Clínica Médico-Dental Pilar Vara priorizamos tu bienestar con un enfoque médico integral, diagnósticos precisos en el acto y un equipo comprometido con la excelencia humana y tecnológica."
        primaryCta={{
          label: "Llamar al 985 27 28 13",
          href: "tel:985272813",
        }}
        secondaryCta={{
          label: "Cómo llegar a la clínica",
          href: "#como-llegar",
        }}
        imageSrc="/images/contacto-hero.webp"
        imageAlt="Instalaciones de recepción y atención médica en Clínica Pilar Vara Oviedo"
        priority={true}
      />

      {/* Quality commitment strip */}
      <section className="border-b border-gray-100 bg-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm text-neutral-600">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-neutral-900 shrink-0" />
              <span>
                <strong className="text-neutral-900 font-medium">Diagnóstico médico honesto:</strong> Tratamos lo que necesitas, con rigor y claridad.
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-neutral-900 shrink-0" />
              <span>
                <strong className="text-neutral-900 font-medium">Respuesta ágil:</strong> Atendemos llamadas y formularios en menos de 24h.
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Award className="w-5 h-5 text-neutral-900 shrink-0" />
              <span>
                <strong className="text-neutral-900 font-medium">Dirección Médica Colegiada:</strong> Dra. Pilar Vara (Medicina y Odontología).
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Contact Section */}
      <section className="py-16 sm:py-24 bg-white" id="formulario">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Form (7 cols) */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            {/* Right Column: Direct Contact Info Cards (5 cols) */}
            <div className="lg:col-span-5">
              <ContactCards />
            </div>
          </div>
        </div>
      </section>

      {/* Location, Map & Directions Section */}
      <div id="como-llegar">
        <MapAndDirections />
      </div>
    </div>
  );
}
