import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Phone,
  Clock,
  ShieldAlert,
  Sparkles,
  CheckCircle2,
  Award,
  Stethoscope,
  Activity,
  Cpu,
  Scan,
  HeartPulse,
  Microscope,
  Star,
  MapPin,
  Smile,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Clínica Médico-Dental Dra. Pilar Vara | Odontología y Medicina en Oviedo",
  description:
    "Clínica dental de referencia en Oviedo liderada por la Dra. Pilar Vara, Doctora en Medicina y Cirugía y Odontóloga. Enfoque médico integral, tecnología 3D CBCT, implantes, ortodoncia invisible y urgencias de fin de semana.",
  keywords: [
    "clinica dental oviedo",
    "dra pilar vara",
    "dentista oviedo",
    "medicina y odontologia oviedo",
    "implantes dentales oviedo",
    "ortodoncia invisible oviedo",
    "urgencias dentales fin de semana oviedo",
    "scanner 3d dental oviedo",
  ],
  alternates: {
    canonical: "https://pilarvara.com",
  },
};

const STATS_DATA = [
  {
    value: "+20",
    label: "Años de experiencia",
    description: "Trayectoria médica y odontológica continuada en Oviedo",
  },
  {
    value: "100%",
    label: "Diagnóstico médico",
    description: "Atención directa y personalizada por la Dra. Pilar Vara",
  },
  {
    value: "3D",
    label: "Tecnología CBCT",
    description: "Planificación digital milimétrica de baja radiación",
  },
  {
    value: "Sáb · Dom",
    label: "Urgencias de fin de semana",
    description: "Atención prioritaria con cita previa telefónica",
  },
];

const CREDIBILITY_BADGES = [
  {
    icon: Stethoscope,
    title: "Dra. Pilar Vara",
    subtitle: "Doctora en Medicina y Cirugía y Odontóloga",
    text: "Enfoque médico integral que conecta la salud bucodental con el bienestar de todo el organismo.",
  },
  {
    icon: Scan,
    title: "Tecnología 3D & Láser",
    subtitle: "Tomografía CBCT y Láser Diodo",
    text: "Diagnóstico digital tridimensional sin moldes incómodos y microcirugía guiada de alta precisión.",
  },
  {
    icon: ShieldAlert,
    title: "Urgencias en Fines de Semana",
    subtitle: "Atención con llamada previa",
    text: "Respuesta rápida ante dolores agudos, traumatismos y emergencias en sábados y domingos.",
  },
  {
    icon: Award,
    title: "+20 Años en Oviedo",
    subtitle: "Avenida de Colón 16, 3º",
    text: "Dos décadas cuidando sonrisas de familias asturianas con rigor científico y máxima cercanía.",
  },
];

const SPECIALTIES_DATA = [
  {
    id: "implantes",
    number: "01",
    title: "Implantes Dentales",
    subtitle: "Carga inmediata & Factores de Crecimiento PRGF",
    description:
      "Recupera la función masticatoria y la estética en un solo día con técnicas guiadas por ordenador y bioestimulación con plasma rico en factores de crecimiento.",
    bullets: [
      "Dientes fijos en 24 horas con carga inmediata",
      "Regeneración ósea y tisular con PRGF autólogo",
      "Procedimiento mínimamente invasivo sin dolor",
    ],
    href: "/tratamientos#implantes",
  },
  {
    id: "ortodoncia",
    number: "02",
    title: "Ortodoncia Invisible & Digital",
    subtitle: "Alineadores transparentes y biomecánica avanzada",
    description:
      "Alineación dental precisa, discreta y cómoda mediante férulas transparentes personalizadas diseñadas a partir de un escaneado tridimensional de tu boca.",
    bullets: [
      "Simulación 3D del resultado antes de comenzar",
      "Alineadores removibles, transparentes y cómodos",
      "Corrección estética y de mordida para todas las edades",
    ],
    href: "/tratamientos#ortodoncia",
  },
  {
    id: "estetica",
    number: "03",
    title: "Estética Dental & DSD",
    subtitle: "Diseño digital de sonrisa, carillas y blanqueamiento",
    description:
      "Armonía facial personalizada mediante carillas ultrafinas de porcelana o composite de alta mimetización y blanqueamiento clínico sin sensibilidad.",
    bullets: [
      "Carillas de porcelana y composite de alta estética",
      "Estudio y diseño digital facial de la sonrisa",
      "Blanqueamiento dental seguro y de efecto duradero",
    ],
    href: "/tratamientos#estetica",
  },
  {
    id: "conservadora",
    number: "04",
    title: "Odontología Conservadora & Endodoncia",
    subtitle: "Preservación biológica de tu diente original",
    description:
      "Salvamos piezas dentales comprometidas mediante endodoncia rotatoria de alta precisión y reconstrucciones estéticas bioactivas que respetan el tejido sano.",
    bullets: [
      "Tratamiento de conductos en sesión única confortable",
      "Obturaciones estéticas con resinas biomiméticas",
      "Preservación prioritaria de tus piezas naturales",
    ],
    href: "/tratamientos#conservadora",
  },
  {
    id: "rehabilitacion",
    number: "05",
    title: "Rehabilitación Oral & Prótesis",
    subtitle: "Zirconio biocompatible y equilibrio neuromuscular",
    description:
      "Reconstrucción integral de bocas desgastadas o con ausencias múltiples empleando coronas de zirconio de máxima resistencia y corrección de la articulación (ATM).",
    bullets: [
      "Estructuras de zirconio CAD/CAM de máxima biocompatibilidad",
      "Tratamiento de bruxismo y trastornos de la mandíbula (ATM)",
      "Oclusión y masticación armónica a largo plazo",
    ],
    href: "/tratamientos#rehabilitacion",
  },
  {
    id: "periodoncia",
    number: "06",
    title: "Periodoncia Avanzada",
    subtitle: "Salud de encías, microbioma y prevención sistémica",
    description:
      "Tratamiento médico de la gingivitis y periodontitis para frenar la pérdida ósea, evitar la caída de dientes y proteger tu salud cardiovascular y metabólica.",
    bullets: [
      "Diagnóstico microbiológico y desinfección periodontal",
      "Tratamiento con láser diodo para regeneración gingival",
      "Mantenimientos preventivos periódicos individualizados",
    ],
    href: "/tratamientos#periodoncia",
  },
];

const TECH_ITEMS = [
  {
    icon: Scan,
    title: "Scanner 3D CBCT y Ortopantomografía",
    description:
      "Imágenes volumétricas en alta definición con un 80% menos de radiación. Diagnóstico óseo y nervioso exacto para cirugías sin imprevistos.",
  },
  {
    icon: Activity,
    title: "Centrífuga de Factores de Crecimiento PRGF",
    description:
      "Tecnología biológica patentada (Endoret) que aprovecha las plaquetas del propio paciente para acelerar la cicatrización y regeneración tisular.",
  },
  {
    icon: Cpu,
    title: "Motor de Endodoncia Rotatoria",
    description:
      "Sistemas rotatorios y reciprocantes guiados por localizador apical electrónico para desinfectar y sellar conductos radiculares sin dolor.",
  },
  {
    icon: Sparkles,
    title: "Láser Diodo Quirúrgico y Terapéutico",
    description:
      "Bioestimulación celular, hemostasia inmediata sin suturas molestas y eliminación bacteriana selectiva en bolsas periodontales e implantes.",
  },
  {
    icon: HeartPulse,
    title: "Clínica Cardioprotegida (DEA)",
    description:
      "Instalaciones médicas equipadas con desfibrilador semiautomático y personal médico capacitado para actuar ante cualquier emergencia vital.",
  },
  {
    icon: Microscope,
    title: "Magnificación Óptica de Precisión",
    description:
      "Sistemas de magnificación clínica para tratamientos conservadores mínimamente invasivos que respetan cada micra de esmalte y dentina.",
  },
];

const TESTIMONIALS_DATA = [
  {
    name: "Tomás Cuellar",
    location: "Oviedo",
    treatment: "Implantes Dentales y Coronas",
    text: "Experiencia en esta clínica muy positiva, tras varios implantes con sus correspondientes coronas me ha mejorado mucho mi vida, pues llevaba muchos años sin piezas y masticando con lo poco que tenía. Tienen unos profesionales fantásticos, te evalúan y aconsejan de cualquier problema que puedas tener. Por otra parte Mª Pilar la que encabeza el equipo, es una persona cercana, familiar y cariñosa con el cliente, muy contento y recomiendo esta clínica, muchas gracias a todo el equipo.",
  },
  {
    name: "Juan Valbuena",
    location: "Oviedo",
    treatment: "Intervenciones Quirúrgicas & Cirugía",
    text: "Solo tengo buenas palabras para la Doctora Pilar Vara y su magnífico equipo, después de llegar a la clínica con un problema muy grave que se tradujo en varias intervenciones quirúrgicas el resultado ha sido excepcional. Destaco el trato personalizado y la profesionalidad de todo el equipo, en especial Conchi y Natalia. Gracias por vuestra amabilidad y compromiso.",
  },
  {
    name: "Verónica Martínez",
    location: "Oviedo",
    treatment: "Diagnóstico Médico y Tratamiento",
    text: "Excelentes profesionales. Me siento muy satisfecha con el trato y el servicio recibido, me quedo corta con 5 estrellas, me encantaría ponerles muchas más. Nada más llegar nos recibieron con mucha amabilidad. Seguimos los pasos que nos indicaron para revisarme, Pilar me expuso lo que tenía en la boca, de una manera muy cercana, explicándome con claridad los tecnicismos y aclarándome todas las dudas que tenía para solucionarlo.",
  },
  {
    name: "Inés García",
    location: "Oviedo",
    treatment: "Limpieza en Profundidad & Blanqueamiento",
    text: "Muy contenta con los resultados de la clínica Pilar Vara, perfecta atención personalizada y equipo estupendo, transmitiendo confianza y seguridad. Fabulosa limpieza en profundidad y sin dolor, blanqueamiento con rapidísimos resultados. Demuestran ser muy profesionales en cada uno de los pasos a seguir, en general muy agradecida, recomendable 100%.",
  },
];

const BLOG_PREVIEWS = [
  {
    title: "¿Cómo influye la salud de tus encías en tu corazón y diabetes?",
    category: "Medicina & Periodoncia",
    excerpt:
      "La periodontitis no es un problema aislado de la boca. Conoce la evidencia médica sobre su impacto directo en el riesgo cardiovascular y el control glucémico.",
    readTime: "4 min de lectura",
    href: "/blog",
  },
  {
    title: "Factores de crecimiento PRGF-Endoret: la revolución en cirugía oral",
    category: "Implantología Biológica",
    excerpt:
      "Cómo las proteínas bioactivas obtenidas de tu propia sangre permiten acelerar la cicatrización ósea, reduciendo drásticamente la inflamación postoperatoria.",
    readTime: "5 min de lectura",
    href: "/blog",
  },
  {
    title: "Protocolo ante urgencias dentales: pautas inmediatas de actuación",
    category: "Salud y Prevención",
    excerpt:
      "Qué hacer paso a paso durante los primeros 60 minutos tras un golpe, caída de pieza o dolor agudo antes de acudir a la consulta de urgencias.",
    readTime: "3 min de lectura",
    href: "/blog",
  },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Dentist", "MedicalBusiness"],
    "name": "Clínica Médico-Dental Dra. Pilar Vara",
    "image": "https://pilarvara.com/images/home-hero.webp",
    "@id": "https://pilarvara.com",
    "url": "https://pilarvara.com",
    "telephone": "+34985272813",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Avenida de Colón 16, 3º",
      "addressLocality": "Oviedo",
      "postalCode": "33013",
      "addressRegion": "Asturias",
      "addressCountry": "ES",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 43.3644,
      "longitude": -5.8512,
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:30",
        "closes": "19:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Saturday", "Sunday"],
        "description": "Urgencias dentales bajo cita previa telefónica",
        "opens": "10:00",
        "closes": "20:00",
      },
    ],
    "medicalSpecialty": [
      "Dentistry",
      "Periodontics",
      "Orthodontics",
      "Implantology",
      "Oral Surgery",
    ],
    "founder": {
      "@type": "Person",
      "name": "Dra. Pilar Vara",
      "jobTitle": "Doctora en Medicina y Cirugía y Odontóloga",
    },
  };

  return (
    <>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="bg-white text-[#0a0a0a] selection:bg-neutral-900 selection:text-white">
        {/* ========================================================================= */}
        {/* 1. HERO SECTION: Standardized text-left, full-bleed visual right */}
        {/* ========================================================================= */}
        <Hero
          title="Medicina y Odontología integradas para tu salud global."
          description="Un diagnóstico médico integral con más de 20 años de experiencia, tecnología 3D de vanguardia y tratamientos personalizados en el centro de Oviedo."
          primaryCta={{
            label: "Pedir Cita Previa",
            href: "/contacto",
          }}
          secondaryCta={{
            label: "Servicio de Urgencias",
            href: "/urgencias",
          }}
          imageSrc="/images/home-hero.webp"
          imageAlt="Clínica Médico-Dental Dra. Pilar Vara en Oviedo"
          priority={true}
        />

        {/* Trust indicators strip */}
        <section className="border-b border-gray-100 bg-white py-4 sm:py-5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-y-3 gap-x-6 text-xs text-neutral-500">
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <span className="font-semibold text-neutral-800">4.9 / 5</span>
                <span className="text-neutral-400">(+180 opiniones)</span>
              </div>

              <span className="text-neutral-300 hidden sm:inline">·</span>

              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                <span>Avda. de Colón 16, 3º · Oviedo</span>
              </div>

              <span className="text-neutral-300 hidden sm:inline">·</span>

              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-neutral-400" />
                <a
                  href="tel:985272813"
                  className="hover:text-neutral-900 transition-colors"
                >
                  985 27 28 13
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 2. CREDIBILITY BADGES & QUICK STATS */}
        {/* ========================================================================= */}
        <section className="py-12 md:py-16 border-y border-[#e5e7eb] bg-neutral-50/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* 4 Credibility Pillar Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {CREDIBILITY_BADGES.map((badge, idx) => {
                const IconComponent = badge.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white border border-[#e5e7eb] hover:border-neutral-400/80 transition-all duration-200 shadow-sm flex flex-col justify-between group"
                  >
                    <div>
                      <div className="w-11 h-11 rounded-xl bg-neutral-100 text-[#0a0a0a] group-hover:bg-[#0a0a0a] group-hover:text-white transition-colors duration-200 flex items-center justify-center mb-4">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-semibold text-[#0a0a0a] mb-1">
                        {badge.title}
                      </h3>
                      <p className="text-xs font-medium text-neutral-500 mb-2.5">
                        {badge.subtitle}
                      </p>
                      <p className="text-xs text-neutral-600 leading-relaxed">
                        {badge.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Numbers / Stats Strip */}
            <div className="mt-10 pt-10 border-t border-[#e5e7eb] grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              {STATS_DATA.map((stat, i) => (
                <div key={i} className="px-2">
                  <p className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0a0a0a]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-neutral-800">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-neutral-500 hidden sm:block">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. FILOSOFÍA MÉDICA: "Por qué Medicina y Odontología" */}
        {/* ========================================================================= */}
        <section className="py-16 md:py-24 lg:py-28 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Column: Photo of Dra. Pilar Vara */}
              <div className="lg:col-span-5 relative order-2 lg:order-1">
                <div className="relative rounded-3xl overflow-hidden border border-[#e5e7eb] bg-neutral-100 shadow-md aspect-square max-w-md mx-auto lg:max-w-none">
                  <Image
                    src="/images/pilarvara.jpg"
                    alt="Dra. Pilar Vara, Doctora en Medicina y Cirugía y Odontóloga en Oviedo"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                  {/* Doctor identification pill */}
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-white/60 shadow-sm text-left">
                    <p className="text-xs font-semibold text-[#0a0a0a]">
                      Dra. Pilar Vara
                    </p>
                    <p className="text-[11px] text-neutral-500">
                      Doctora en Medicina y Cirugía · Odontóloga
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Narrative & 3 Systemic Pillars */}
              <div className="lg:col-span-7 space-y-6 text-left order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 text-xs font-semibold uppercase tracking-wider text-neutral-600">
                  Filosofía de Consulta
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#0a0a0a] leading-tight">
                  Por qué unimos Medicina y Odontología.
                </h2>

                <p className="text-base text-neutral-600 leading-relaxed">
                  La odontología convencional suele concentrarse únicamente en el
                  diente como una estructura aislada. En nuestra clínica, la{" "}
                  <strong className="text-neutral-900 font-semibold">
                    Dra. Pilar Vara
                  </strong>
                  , Doctora en Medicina y Cirugía además de Odontóloga, aborda tu
                  boca como lo que verdaderamente es: el reflejo y la puerta de
                  entrada a tu salud sistémica.
                </p>

                <blockquote className="p-4 rounded-xl border-l-2 border-neutral-900 bg-neutral-50/80 text-xs text-neutral-700 italic leading-relaxed">
                  «La salud oral no es independiente del cuerpo; la inflamación bucodental repercute de manera directa en el sistema cardiovascular y metabólico.»
                </blockquote>

                {/* 3 Pillars List */}
                <div className="pt-2 space-y-4">
                  <div className="p-4 rounded-2xl border border-[#e5e7eb] bg-neutral-50/50 hover:bg-neutral-50 transition-colors">
                    <div className="flex items-start gap-3.5">
                      <div className="w-8 h-8 rounded-lg bg-white border border-[#e5e7eb] text-neutral-900 flex items-center justify-center shrink-0 mt-0.5">
                        <HeartPulse className="w-4 h-4 text-rose-600" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#0a0a0a]">
                          Eje Periodontal, Cardiovascular y Metabólico
                        </h3>
                        <p className="mt-1 text-xs text-neutral-600 leading-relaxed">
                          La infección periodontal crónica y las bacterias orales
                          migran al torrente sanguíneo, aumentando el riesgo de
                          accidentes cardiovasculares y descompensando la diabetes
                          mellitus. Tratar las encías es proteger tu organismo.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl border border-[#e5e7eb] bg-neutral-50/50 hover:bg-neutral-50 transition-colors">
                    <div className="flex items-start gap-3.5">
                      <div className="w-8 h-8 rounded-lg bg-white border border-[#e5e7eb] text-neutral-900 flex items-center justify-center shrink-0 mt-0.5">
                        <Activity className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#0a0a0a]">
                          Medicina Regenerativa Tisular (PRGF)
                        </h3>
                        <p className="mt-1 text-xs text-neutral-600 leading-relaxed">
                          Utilizamos factores de crecimiento obtenidos de tu
                          propia sangre para inducir una regeneración ósea y gingival
                          acelerada, reduciendo al mínimo la inflamación postoperatoria
                          con un 0% de riesgo de rechazo inmunológico.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl border border-[#e5e7eb] bg-neutral-50/50 hover:bg-neutral-50 transition-colors">
                    <div className="flex items-start gap-3.5">
                      <div className="w-8 h-8 rounded-lg bg-white border border-[#e5e7eb] text-neutral-900 flex items-center justify-center shrink-0 mt-0.5">
                        <Microscope className="w-4 h-4 text-emerald-600" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#0a0a0a]">
                          Mínima Invasión y Preservación Biológica
                        </h3>
                        <p className="mt-1 text-xs text-neutral-600 leading-relaxed">
                          Ningún implante o prótesis supera al diente natural sano.
                          Nuestra prioridad es siempre el diagnóstico precoz y los
                          tratamientos conservadores para prolongar la vida de tus
                          piezas originales.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/tratamientos"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0a0a0a] hover:text-neutral-600 transition-colors"
                  >
                    <span>Conoce nuestro protocolo de diagnóstico médico</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. ESPECIALIDADES DESTACADAS: Apple-Style Cards con enlaces a /tratamientos */}
        {/* ========================================================================= */}
        <section className="py-16 md:py-24 bg-neutral-50/50 border-t border-[#e5e7eb]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-6">
              <div className="space-y-2 max-w-2xl text-left">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Tratamientos Odontológicos Integrales
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#0a0a0a]">
                  Especialidades clínicas de alta precisión.
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 font-normal">
                  Planes de tratamiento personalizados con soporte digital 3D y
                  garantía de seguimiento médico continuado.
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href="/tratamientos"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#e5e7eb] bg-white text-xs font-medium text-[#0a0a0a] hover:bg-neutral-100 hover:border-neutral-400 transition-all active:scale-[0.98]"
                >
                  <span>Ver todos los tratamientos</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* 6 Specialty Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {SPECIALTIES_DATA.map((specialty) => (
                <div
                  key={specialty.id}
                  className="group relative rounded-3xl bg-white border border-[#e5e7eb] p-7 sm:p-8 flex flex-col justify-between hover:border-neutral-400 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div>
                    {/* Header: Number & Micro tag */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono font-bold text-neutral-400">
                        {specialty.number}
                      </span>
                      <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                        Especialidad
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-semibold text-[#0a0a0a] group-hover:text-neutral-900 transition-colors">
                      {specialty.title}
                    </h3>
                    <p className="text-xs font-medium text-neutral-500 mt-1 mb-3">
                      {specialty.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-xs text-neutral-600 leading-relaxed mb-6">
                      {specialty.description}
                    </p>

                    {/* Key bullets */}
                    <ul className="space-y-2 mb-6 border-t border-neutral-100 pt-4">
                      {specialty.bullets.map((bullet, i) => (
                        <li
                          key={i}
                          className="text-xs text-neutral-600 flex items-center gap-2"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-neutral-800 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Footer: Direct Link to anchor on /tratamientos */}
                  <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                    <Link
                      href={specialty.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0a0a0a] group-hover:text-neutral-600 transition-colors"
                      aria-label={`Saber más sobre ${specialty.title}`}
                    >
                      <span>Saber más sobre el tratamiento</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom highlight banner */}
            <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#0a0a0a] text-white flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center md:text-left">
                <p className="text-base sm:text-lg font-semibold">
                  ¿Tienes dudas sobre qué tratamiento se adapta a tu caso?
                </p>
                <p className="text-xs sm:text-sm text-neutral-400">
                  Realizamos una primera valoración clínica completa con radiografía
                  digital sin compromiso.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/contacto"
                  className="px-6 py-3 rounded-full bg-white text-[#0a0a0a] text-xs font-semibold hover:bg-neutral-100 transition-colors"
                >
                  Solicitar Cita de Diagnóstico
                </Link>
                <a
                  href="tel:985272813"
                  className="px-5 py-3 rounded-full border border-neutral-700 text-white text-xs font-medium hover:bg-neutral-900 transition-colors"
                >
                  Llamar: 985 27 28 13
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 5. TECNOLOGÍA DE VANGUARDIA: Showcase con iconos modernos Lucide */}
        {/* ========================================================================= */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12 md:mb-16 text-left space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Instalaciones y Equipamiento
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#0a0a0a]">
                Tecnología médica de vanguardia.
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 font-normal leading-relaxed">
                Invertimos en la aparatología diagnóstica y terapéutica más avanzada
                de Oviedo para asegurar tratamientos indoloros, mínimamente invasivos y
                con resultados biológicamente estables.
              </p>
            </div>

            {/* Tech grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TECH_ITEMS.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 sm:p-7 rounded-2xl border border-[#e5e7eb] bg-white hover:border-neutral-400/80 transition-all duration-200 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-neutral-100 text-[#0a0a0a] flex items-center justify-center mb-5">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-semibold text-[#0a0a0a] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-neutral-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 6. URGENCIAS CALLOUT SECTION: Alto impacto pero sobrio */}
        {/* ========================================================================= */}
        <section className="py-12 md:py-16 bg-neutral-900 text-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Emergency Details */}
              <div className="lg:col-span-8 space-y-4 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-medium">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Atención en Fines de Semana con Cita Previa</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
                  ¿Tienes una urgencia dental en Oviedo?
                </h2>

                <p className="text-sm sm:text-base text-neutral-300 font-normal leading-relaxed max-w-2xl">
                  Un dolor agudo, un flemón inflamatorio o la rotura imprevista de un
                  diente no pueden esperar al lunes. En Clínica Dra. Pilar Vara
                  atendemos emergencias bucodentales durante los fines de semana
                  mediante llamada y coordinación telefónica previa.
                </p>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-neutral-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Dolor agudo y pulpitis</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Traumatismos y fracturas</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Rotura de prótesis o piezas</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Direct Call Box */}
              <div className="lg:col-span-4 bg-neutral-800/80 border border-neutral-700/80 p-6 sm:p-7 rounded-3xl backdrop-blur-sm text-center lg:text-left space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Contacto de Urgencias
                </p>

                <div className="space-y-2">
                  <a
                    href="tel:985272813"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-[#0a0a0a] text-sm font-semibold hover:bg-neutral-100 transition-colors shadow-sm"
                  >
                    <Phone className="w-4 h-4 text-neutral-900" />
                    <span>Llamar al 985 27 28 13</span>
                  </a>

                  <a
                    href="tel:608913366"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-neutral-700 bg-transparent text-white text-xs font-medium hover:bg-neutral-700/50 transition-colors"
                  >
                    <span>Móvil directo: 608 91 33 66</span>
                  </a>
                </div>

                <div className="pt-2 border-t border-neutral-700/60 text-center">
                  <Link
                    href="/urgencias"
                    className="inline-flex items-center gap-1 text-xs text-neutral-300 hover:text-white transition-colors"
                  >
                    <span>Ver protocolo de urgencias completo</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 7. TESTIMONIOS Y PACIENTES SATISFECHOS */}
        {/* ========================================================================= */}
        <section className="py-16 md:py-24 bg-neutral-50/40 border-b border-[#e5e7eb]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-amber-800 text-xs font-medium">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>4.9 / 5 estrellas en valoraciones verificadas</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#0a0a0a]">
                La confianza de nuestros pacientes.
              </h2>
              <p className="text-sm sm:text-base text-neutral-600">
                La cercanía en el trato humano, la minuciosidad médica y la total
                ausencia de dolor son el mayor testimonio de nuestro trabajo diario.
              </p>
            </div>

            {/* Testimonials 4-Card Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {TESTIMONIALS_DATA.map((t, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-[#e5e7eb] shadow-sm flex flex-col justify-between"
                >
                  <div>
                    {/* Stars */}
                    <div className="flex text-amber-400 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    {/* Testimonial text */}
                    <p className="text-xs text-neutral-700 leading-relaxed italic mb-4">
                      «{t.text}»
                    </p>
                  </div>

                  {/* Author */}
                  <div className="pt-3 border-t border-neutral-100">
                    <p className="text-xs font-semibold text-[#0a0a0a]">
                      {t.name}
                    </p>
                    <p className="text-[11px] text-neutral-500">
                      {t.treatment} · {t.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 8. BLOG & DIVULGACIÓN MÉDICA (Conexión indispensable a /blog) */}
        {/* ========================================================================= */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div className="space-y-2 max-w-2xl text-left">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Divulgación Científica y Consejos
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#0a0a0a]">
                  Aprende a cuidar tu salud bucodental.
                </h2>
                <p className="text-sm sm:text-base text-neutral-600">
                  Artículos redactados por el equipo médico de la clínica sobre
                  prevención, odontología biológica y nuevos avances tecnológicos.
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#e5e7eb] bg-white text-xs font-medium text-[#0a0a0a] hover:bg-neutral-100 hover:border-neutral-400 transition-all active:scale-[0.98]"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Ir al Blog Dental</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* 3 Blog cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {BLOG_PREVIEWS.map((post, idx) => (
                <div
                  key={idx}
                  className="group rounded-3xl border border-[#e5e7eb] bg-white p-6 sm:p-7 flex flex-col justify-between hover:border-neutral-400 hover:shadow-md transition-all duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">
                        {post.category}
                      </span>
                      <span className="text-[11px] text-neutral-400">
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-semibold text-[#0a0a0a] group-hover:text-neutral-700 transition-colors leading-snug mb-2.5">
                      {post.title}
                    </h3>

                    <p className="text-xs text-neutral-600 leading-relaxed mb-6">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-100">
                    <Link
                      href={post.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0a0a0a] group-hover:text-neutral-600 transition-colors"
                    >
                      <span>Leer artículo</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 9. FINAL CTA SECTION: Inviting & Minimalist */}
        {/* ========================================================================= */}
        <section className="py-16 md:py-24 border-t border-[#e5e7eb] bg-neutral-50/40">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#e5e7eb] bg-white text-xs font-medium text-neutral-800 shadow-sm">
              <Smile className="w-3.5 h-3.5 text-neutral-700" />
              <span>Primera Consulta Diagnóstica en Oviedo</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#0a0a0a] max-w-3xl mx-auto leading-tight">
              Da el primer paso hacia una boca sana y un bienestar duradero.
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-neutral-600 max-w-2xl mx-auto leading-relaxed">
              Te esperamos en nuestra consulta en el centro de Oviedo. Evaluaremos tu
              salud oral con tecnología tomográfica 3D y te explicaremos con total
              claridad médica las mejores opciones para ti.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <Link
                href="/contacto"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#0a0a0a] text-white text-sm font-semibold hover:bg-neutral-800 transition-all shadow-sm active:scale-[0.98]"
              >
                <Calendar className="w-4 h-4" />
                <span>Pedir Cita Online</span>
                <ArrowRight className="w-4 h-4 text-neutral-400" />
              </Link>

              <a
                href="tel:985272813"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-[#e5e7eb] bg-white text-[#0a0a0a] text-sm font-semibold hover:bg-neutral-100 hover:border-neutral-300 transition-all active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 text-neutral-700" />
                <span>Llamar al 985 27 28 13</span>
              </a>
            </div>

            <div className="pt-8 border-t border-[#e5e7eb] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-neutral-500 max-w-2xl mx-auto">
              <div className="flex items-center justify-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-neutral-700" />
                <span>Avenida de Colón 16, 3º · Oviedo</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Clock className="w-3.5 h-3.5 text-neutral-700" />
                <span>Lunes a Viernes de 9:30 a 19:30</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <ShieldAlert className="w-3.5 h-3.5 text-neutral-700" />
                <span>Urgencias en fin de semana con llamada</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

