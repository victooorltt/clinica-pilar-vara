import type { Metadata } from "next";
import Hero from "@/components/Hero";
import BlogGrid from "./components/BlogGrid";
import { getAllPosts, getCategories } from "./blog-data";
import Link from "next/link";
import { ArrowRight, BookOpen, Sparkles, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog Dental y Divulgación Médica | Dra. Pilar Vara Oviedo",
  description:
    "Artículos médicos y consejos de salud bucodental de la Dra. Pilar Vara. Conoce la conexión periodontitis-Alzhéimer, implantes dentales, blanqueamiento y tecnología 3D.",
  alternates: {
    canonical: "https://pilarvara.com/blog",
  },
  openGraph: {
    title: "Blog Dental y Divulgación Médica | Clínica Pilar Vara",
    description:
      "Artículos de rigor científico y consejos de odontología médica avanzada en Oviedo por la Dra. Pilar Vara.",
    url: "https://pilarvara.com/blog",
    images: [
      {
        url: "/images/blog-hero.webp",
        width: 1200,
        height: 675,
        alt: "Blog de divulgación odontológica y médica de la Dra. Pilar Vara",
      },
    ],
  },
};

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getCategories();

  return (
    <div className="w-full">
      {/* Hero Section following Hero Standard */}
      <Hero
        title="Criterio médico y conocimiento para el cuidado de tu boca"
        description="Publicaciones basadas en evidencia científica, avances en biotecnología odontológica y recomendaciones clínicas redactadas directamente por la Dra. Pilar Vara."
        primaryCta={{
          label: "Explorar Artículos",
          href: "#articulos",
        }}
        secondaryCta={{
          label: "Consultar a la Doctora",
          href: "/contacto",
        }}
        imageSrc="/images/blog-hero.webp"
        imageAlt="Dra. Pilar Vara analizando diagnósticos digitales tridimensionales"
        priority={true}
      />

      {/* Editorial Value Strip */}
      <section className="border-b border-gray-100 bg-neutral-50/50 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm text-neutral-600">
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-neutral-900 shrink-0" />
              <span>
                <strong className="text-neutral-900 font-medium">Rigor biomédico:</strong> Fuentes científicas como Science Advances y consenso clínico.
              </span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-neutral-900 shrink-0" />
              <span>
                <strong className="text-neutral-900 font-medium">Supervisión directa:</strong> Contenidos firmados por la Dra. Pilar Vara.
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-neutral-900 shrink-0" />
              <span>
                <strong className="text-neutral-900 font-medium">Enfoque preventivo:</strong> Consejos aplicables a tu higiene y salud familiar.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Directory & Filtering */}
      <section className="py-16 sm:py-24 bg-white" id="articulos">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0a0a0a]">
              Últimas publicaciones clínicas
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              Filtra por especialidad o busca temas de tu interés para conocer cómo la medicina y la odontología se complementan.
            </p>
          </div>

          <BlogGrid initialPosts={posts} categories={categories} />
        </div>
      </section>

      {/* Bottom Consultation CTA */}
      <section className="bg-neutral-900 text-white py-16 sm:py-20 border-t border-neutral-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-medium bg-neutral-800 text-neutral-200 border border-neutral-700 mb-6">
            <span>Consulta Personalizada en Oviedo</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white">
            ¿Tienes dudas sobre tu caso particular?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto leading-relaxed">
            Cada boca y cada paciente son únicos. Te invitamos a una primera valoración diagnóstica con la Dra. Pilar Vara para evaluar tu estado bucodental con tecnología 3D y total honestidad médica.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium rounded-full bg-white text-neutral-900 hover:bg-neutral-100 transition-colors shadow-sm"
            >
              <span>Solicitar cita en Oviedo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:985272813"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium rounded-full bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700 transition-colors"
            >
              <span>Llamar al 985 27 28 13</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
