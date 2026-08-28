import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import UrgencyProtocolBanner from "./components/UrgencyProtocolBanner";
import FirstAidGuide from "./components/FirstAidGuide";
import TechEquipmentShowcase from "./components/TechEquipmentShowcase";
import LocationDirections from "./components/LocationDirections";
import UrgentConsultationForm from "./components/UrgentConsultationForm";
import { ChevronRight, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  metadataBase: new URL("https://pilarvara.com"),
  title: "Servicio de Urgencias Dentales en Oviedo | Clínica Médico-Dental Pilar Vara",
  description:
    "Atención dental urgente y prioritaria en Oviedo, Asturias. Alivio inmediato para dolor agudo, flemones, traumatismos dentales y sangrados. Fines de semana con aviso previo: 985 27 28 13 / 608 91 33 66.",
  keywords: [
    "urgencias dentales oviedo",
    "dentista urgencias oviedo fin de semana",
    "dolor muela urgente oviedo",
    "flemon dental urgente asturias",
    "diente roto urgencia oviedo",
    "clinica dental pilar vara urgencias",
    "urgencia odontologica oviedo",
  ],
  alternates: {
    canonical: "https://pilarvara.com/urgencias",
  },
  openGraph: {
    title: "Servicio de Urgencias Dentales en Oviedo | Clínica Pilar Vara",
    description:
      "Atención dental urgente y prioritaria, también en fines de semana con cita previa telefónica. Alivio inmediato de dolor agudo, traumatismos e infecciones bucodentales.",
    url: "https://pilarvara.com/urgencias",
    siteName: "Clínica Médico-Dental Pilar Vara",
    images: [
      {
        url: "/images/urgencias-hero.webp",
        width: 1376,
        height: 768,
        alt: "Gabinete de Urgencias Dentales en Clínica Pilar Vara Oviedo",
      },
    ],
    locale: "es_ES",
    type: "website",
  },
};

export default function UrgenciasPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Dentist", "EmergencyService", "MedicalBusiness"],
    "name": "Clínica Médico-Dental Pilar Vara - Urgencias Dentales Oviedo",
    "image": "https://pilarvara.com/images/urgencias-hero.webp",
    "url": "https://pilarvara.com/urgencias",
    "telephone": "+34985272813",
    "emergencyTelephone": "+34608913366",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Avenida de Colón 16, 3º",
      "addressLocality": "Oviedo",
      "addressRegion": "Asturias",
      "postalCode": "33013",
      "addressCountry": "ES",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 43.3623,
      "longitude": -5.8502,
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:30",
        "closes": "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Saturday", "Sunday"],
        "description": "Atención urgente previa llamada telefónica al 985 27 28 13 o 608 91 33 66",
      },
    ],
    "medicalSpecialty": [
      "EmergencyDentistry",
      "Endodontics",
      "OralSurgery",
      "DentalImplantology",
      "Periodontics"
    ],
    "availableService": {
      "@type": "MedicalTherapy",
      "name": "Tratamiento de Urgencias Bucodentales",
      "description": "Diagnóstico 3D CBCT y tratamiento inmediato de pulpitis aguda, avulsiones dentales, fracturas óseas y hemorragias bucales.",
    },
  };

  return (
    <div className="w-full bg-white text-[#0a0a0a] selection:bg-neutral-200">
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb strip */}
      <div className="border-b border-[#e5e7eb] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-xs text-neutral-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-neutral-900 transition-colors">
              Inicio
            </Link>
            <ChevronRight className="w-3 h-3 text-neutral-400" />
            <span className="text-[#0a0a0a] font-medium" aria-current="page">
              Urgencias Dentales
            </span>
          </nav>
        </div>
      </div>

      {/* 1. Hero Section (Apple standard: text-left, visual-right, horizontal fade mask) */}
      <Hero
        title="Atención dental urgente y prioritaria, también en fines de semana."
        description="Alivio rápido para dolor agudo, traumatismos e infecciones. Contacto previo imprescindible para organizar tu atención inmediata."
        primaryCta={{
          label: "Llamar al 985 27 28 13",
          href: "tel:985272813",
        }}
        secondaryCta={{
          label: "Móvil Urgencias: 608 91 33 66",
          href: "tel:608913366",
        }}
        imageSrc="/images/urgencias-hero.webp"
        imageAlt="Gabinete equipado para urgencias dentales en Clínica Pilar Vara Oviedo"
        priority={true}
      />

      {/* 2. Banner Protocolo Urgente (High-visibility Apple style callout) */}
      <UrgencyProtocolBanner />

      {/* 3. Guía Rápida de Primeros Auxilios Dentales (Interactive cards: Qué hacer vs Qué evitar) */}
      <FirstAidGuide />

      {/* 4. Equipamiento Médico Avanzado para Emergencias (Real clinic technology showcase) */}
      <TechEquipmentShowcase />

      {/* 5. Ubicación y Cómo Llegar para Urgencias (Oviedo centro, parkings, bus, tren) */}
      <LocationDirections />

      {/* 6. Formulario de Urgencias no críticas o consulta rápida */}
      <UrgentConsultationForm />

      {/* Bottom Multi-Page Cross-Linking Section */}
      <section className="py-14 bg-white border-t border-[#e5e7eb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-neutral-50/70 border border-[#e5e7eb] p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-xl font-bold text-[#0a0a0a] tracking-tight">
                ¿Buscas información sobre tratamientos programados o revisiones?
              </h3>
              <p className="text-sm text-neutral-600 max-w-2xl">
                Si tu situación ya está estabilizada o deseas planificar una consulta ordinaria con la Dra. Pilar Vara, consulta nuestro catálogo completo o ponte en contacto directo.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/tratamientos"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#e5e7eb] text-sm font-semibold text-[#0a0a0a] hover:bg-neutral-100 transition-colors shadow-2xs"
              >
                <span>Ver Tratamientos</span>
                <ArrowRight className="w-4 h-4 text-neutral-500" />
              </Link>

              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0a0a0a] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors shadow-2xs"
              >
                <span>Contactar Clínica</span>
                <ArrowRight className="w-4 h-4 text-neutral-400" />
              </Link>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-transparent text-sm font-medium text-neutral-600 hover:text-[#0a0a0a] transition-colors"
              >
                <span>Blog Dental</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
