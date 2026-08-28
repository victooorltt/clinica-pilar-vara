import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import SpecialtyNav from "./components/SpecialtyNav";
import FaqAccordion from "./components/FaqAccordion";
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Clock,
  ScanFace,
  Cpu,
  Activity,
  Award,
  Calendar,
  Layers,
  ChevronRight,
  Phone,
  Smile,
  Microscope,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Tratamientos Odontológicos Avanzados en Oviedo | Clínica Pilar Vara",
  description:
    "Especialidades odontológicas y médicas de alta precisión en Oviedo: implantes de carga inmediata, ortodoncia invisible, carillas DSD, endodoncia guiada y periodoncia. Dra. Pilar Vara.",
  keywords: [
    "implantes dentales oviedo",
    "ortodoncia invisible oviedo",
    "estetica dental oviedo",
    "endodoncia microscopio oviedo",
    "periodoncia oviedo",
    "clinica pilar vara",
    "carga inmediata asturias",
  ],
  alternates: {
    canonical: "https://pilarvara.com/tratamientos",
  },
};

interface TreatmentSpecialty {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  bullets: string[];
  indications: string[];
  benefits: string[];
  technology: string[];
  ctaText: string;
  ctaParam: string;
  icon: React.ComponentType<{ className?: string }>;
}

const specialtiesData: TreatmentSpecialty[] = [
  {
    id: "implantes",
    category: "Implantología Quirúrgica & Carga Inmediata",
    title: "Implantes Dentales",
    subtitle: "Dientes fijos con máxima biointegración y factores de crecimiento.",
    description:
      "Recupera la función masticatoria completa y la armonía estética de tu boca mediante técnicas de cirugía guiada mínimamente invasiva. Aplicamos biología avanzada y materiales de grado médico para resultados de por vida.",
    imageSrc: "/images/tratamiento-implantes.webp",
    imageAlt: "Cirugía y rehabilitación sobre implantes dentales en Clínica Pilar Vara",
    bullets: [
      "Implantes unitarios y rehabilitaciones de arcada completa sobre fijaciones de titanio grado médico.",
      "Protocolo de Carga Inmediata: colocación de dientes fijos provisionales en el mismo día de la cirugía cuando el caso lo permite.",
      "Regeneración ósea guiada y factores de crecimiento (PRGF / Endoret) mediante centrifugado de sangre del propio paciente para acelerar la osteointegración.",
      "Materiales biocompatibles de máxima gama con coronas anatómicas de zirconio translúcido libre de metales.",
    ],
    indications: [
      "Pérdida de uno o varios dientes",
      "Prótesis removibles inestables o incómodas",
      "Reabsorción y pérdida ósea alveolar",
      "Deseo de dientes fijos en 24 horas",
    ],
    benefits: [
      "100% de fuerza y función masticatoria",
      "Aspecto natural idéntico al esmalte dental",
      "Preservación de la estructura ósea facial",
      "Postoperatorio suave y sin puntos traumáticos",
    ],
    technology: [
      "TAC CBCT 3D de ultra baja radiación",
      "Cirugía guiada por software digital",
      "Centrífuga PRGF / Endoret de BTI",
      "Escáner intraoral óptico sin siliconas",
    ],
    ctaText: "Solicitar Valoración de Implantes",
    ctaParam: "implantes",
    icon: Layers,
  },
  {
    id: "ortodoncia",
    category: "Alineación Digital & Oclusión Funcional",
    title: "Ortodoncia Invisible & Convencional",
    subtitle: "Alineadores transparentes removibles y brackets de zafiro de alta precisión.",
    description:
      "Corregimos la posición de los dientes y la mordida con sistemas estéticos prácticamente invisibles. Diseñamos planes biomecánicos a medida para niños, jóvenes y adultos priorizando la salud articular.",
    imageSrc: "/images/tratamiento-ortodoncia.webp",
    imageAlt: "Ortodoncia invisible y brackets de zafiro de alta precisión en Oviedo",
    bullets: [
      "Ortodoncia Invisible con alineadores transparentes removibles: discreción total, máxima comodidad y extraíbles para comer y cepillarte.",
      "Ortodoncia fija convencional con brackets estéticos de zafiro monocristalino (inapreciables a media distancia) o metálicos de baja fricción.",
      "Ortodoncia interceptiva e infantil: detección precoz y corrección temprana de problemas de desarrollo óseo, paladar estrecho y mordidas cruzadas.",
      "Simulación digital 3D del tratamiento para visualizar el resultado estético final antes de iniciar el procedimiento.",
    ],
    indications: [
      "Apiñamiento dental y dientes montados",
      "Mordida abierta, cruzada o sobremordida",
      "Espacios interdentales y diastemas",
      "Problemas ortopédicos en edad infantil (6-12 años)",
    ],
    benefits: [
      "Alineación armónica respetando tus facciones",
      "Facilidad para mantener una higiene perfecta",
      "Prevención de sobrecargas y desgastes anómalos",
      "Sin urgencias por despegado de alambres molestos",
    ],
    technology: [
      "Escáner digital 3D intraoral de alta precisión",
      "Planificación virtual biomecánica ClinCheck",
      "Cefalometría digital automatizada",
      "Alineadores termoelásticos con memoria continua",
    ],
    ctaText: "Solicitar Estudio de Ortodoncia",
    ctaParam: "ortodoncia",
    icon: Smile,
  },
  {
    id: "estetica",
    category: "Odontología Cosmética & Sonrisa de Autor",
    title: "Estética Dental & Diseño de Sonrisa",
    subtitle: "Carillas de porcelana ultrafinas, composites estratificados y blanqueamiento clínico.",
    description:
      "Perfeccionamos la luz, forma y color de tu sonrisa preservando al máximo el esmalte natural. Mediante el Diseño Digital de Sonrisa (DSD), proyectamos el resultado armónico en función de tus rasgos faciales.",
    imageSrc: "/images/tratamiento-estetica.webp",
    imageAlt: "Estética dental, carillas de porcelana y diseño de sonrisa en Oviedo",
    bullets: [
      "Blanqueamiento dental clínico profesional con lámpara de luz fría en consulta y férulas personalizadas para casa (resultados seguros y sin sensibilidad).",
      "Carillas de porcelana ultrafinas de máxima translucidez óptica y durabilidad superior a 15 años sin desgaste dental agresivo.",
      "Carillas de composite estratificadas artesanalmente a mano alzada para retoques estéticos y cierre de espacios en una sola sesión clínica.",
      "Diseño Digital de Sonrisa (DSD): protocolo fotográfico y prueba directa (mock-up en boca) para previsualizar y consensuar el resultado.",
    ],
    indications: [
      "Dientes oscurecidos o manchados por medicamentos",
      "Dientes cortos, desgastados o con bordes fracturados",
      "Discrepancias de volumen o asimetrías notorias",
      "Deseo de rejuvenecer la sonrisa de forma no invasiva",
    ],
    benefits: [
      "Luminosidad y blancura natural no artificial",
      "Tratamientos ultraconservadores de mínima preparación",
      "Materiales cerámicos que no pierden brillo ni se manchan",
      "Impacto positivo inmediato en la seguridad personal",
    ],
    technology: [
      "Software DSD (Digital Smile Design)",
      "Lámpara LED de fotoactivación de luz fría",
      "Mock-up biomecánico de prueba en vivo",
      "Cerámica microfresada CAD/CAM de alta pureza",
    ],
    ctaText: "Solicitar Consulta de Estética",
    ctaParam: "estetica",
    icon: Sparkles,
  },
  {
    id: "conservadora",
    category: "Preservación Biológica & Micro-Endodoncia",
    title: "Odontología Conservadora & Endodoncia",
    subtitle: "Restauraciones biomiméticas libres de BPA y endodoncia mecanizada con láser.",
    description:
      "Nuestra primera prioridad médica es siempre salvar tu diente natural. Aplicamos principios de odontología biomimética y endodoncia de precisión milimétrica para desinfectar y reconstruir piezas gravemente comprometidas sin dolor.",
    imageSrc: "/images/tratamiento-conservadora.webp",
    imageAlt: "Odontología conservadora y endodoncia microscópica avanzada",
    bullets: [
      "Odontología mínimamente invasiva con composites biomiméticos de última generación libres de bisfenol A (BPA) y microadhesión celular.",
      "Endodoncia mecanizada con limas rotatorias de níquel-titanio termo-tratadas para conductos complejos y curvos.",
      "Localizador electrónico de ápice de alta fidelidad que determina la longitud del diente con exactitud submilimétrica.",
      "Desinfección profunda de conductos radiculares con láser diodo odontológico para eliminar bacterias anaerobias y evitar reinfecciones.",
    ],
    indications: [
      "Caries profundas con dolor o sensibilidad térmica",
      "Infección del nervio dental (pulpitis irreversible)",
      "Traumatismos dentales con fractura de corona",
      "Sustitución de antiguos empastes filtrados o metálicos",
    ],
    benefits: [
      "Conservación de la raíz y diente natural de por vida",
      "Alivio inmediato del dolor punzante en la primera cita",
      "Sellado tridimensional bactericida sin filtraciones",
      "Restauraciones que devuelven la fuerza elástica original",
    ],
    technology: [
      "Magnificación óptica con lupas y microscopio",
      "Localizador de ápice electrónico inteligente",
      "Motor rotatorio con control dinámico de torque",
      "Láser de desinfección tisular diodo",
    ],
    ctaText: "Solicitar Cita de Endodoncia",
    ctaParam: "conservadora",
    icon: Microscope,
  },
  {
    id: "rehabilitacion",
    category: "Oclusión Integral & Disfunción Articular",
    title: "Rehabilitación Dental & Prótesis",
    subtitle: "Prótesis fijas de zirconio y tratamiento del bruxismo con férulas Michigan.",
    description:
      "Restituimos el equilibrio biomecánico y la altura dental en pacientes con ausencias múltiples o desgastes severos provocados por el apretamiento nocturno. Diagnóstico médico de la articulación temporomandibular (ATM).",
    imageSrc: "/images/tratamiento-rehabilitacion.webp",
    imageAlt: "Rehabilitación dental integral y prótesis fija de zirconio en Oviedo",
    bullets: [
      "Prótesis fija sobre dientes naturales e implantes (zirconio monolítico multicapa y disilicato de litio) con mimetismo óptico de alta gama.",
      "Prótesis removibles completas y esqueléticas con anclajes de precisión estéticos que eliminan ganchos metálicos visibles.",
      "Tratamiento integral del bruxismo y de la disfunción de la ATM para aliviar contracturas faciales y dolor cervical.",
      "Diseño y equilibrado milimétrico de férulas de descarga miorrelajantes tipo Michigan rígidas y pulidas en articulador.",
    ],
    indications: [
      "Apretamiento o rechinamiento dental nocturno (bruxismo)",
      "Dolores de mandíbula, chasquidos al masticar o migrañas",
      "Desgaste generalizado del esmalte con pérdida de altura",
      "Necesidad de rehabilitar arcadas completas deterioradas",
    ],
    benefits: [
      "Masticación estable, potente y sin tensiones musculares",
      "Protección absoluta contra fracturas de dientes sanos",
      "Descanso reparador y relajación de la musculatura orofacial",
      "Recuperación de las proporciones juveniles de la cara",
    ],
    technology: [
      "Articulador semiajustable de precisión oclusal",
      "Mapeo digital de contactos oclusales T-Scan",
      "Laboratorio dental especializado en fresado CAD/CAM",
      "Polímeros biocompatibles de grado médico rígido",
    ],
    ctaText: "Solicitar Valoración Oclusal & ATM",
    ctaParam: "rehabilitacion",
    icon: Cpu,
  },
  {
    id: "periodoncia",
    category: "Salud Gingival & Soporte Periodontal",
    title: "Periodoncia Dental",
    subtitle: "Control bacteriano, raspados indoloros por ultrasonidos y prevención ósea.",
    description:
      "Las encías y el hueso alveolar son los cimientos que sostienen tu dentición. Detectamos a tiempo la gingivitis y frenamos la periodontitis (piorrea) para evitar la movilidad y la pérdida irreversible de piezas dentales.",
    imageSrc: "/images/tratamiento-periodoncia.webp",
    imageAlt: "Tratamiento de periodoncia y raspados con ultrasonidos en Clínica Pilar Vara",
    bullets: [
      "Prevención, diagnóstico periodontal exhaustivo y periodontograma digital para monitorizar la profundidad de las bolsas periodontales.",
      "Raspado y alisado radicular (curetajes por cuadrantes) mediante ultrasonidos piezoeléctricos indoloros con control de irrigación antiséptica.",
      "Terapia antimicrobiana y descontaminación bacteriana subgingival para estabilizar los tejidos de soporte.",
      "Programa de mantenimiento periodontal regular individualizado para evitar recidivas y garantizar la estabilidad a largo plazo.",
    ],
    indications: [
      "Sangrado continuo de encías durante el cepillado",
      "Encías enrojecidas, hinchadas o retraídas con raíces expuestas",
      "Movilidad, separación de dientes o sensación de holgura",
      "Mal aliento recurrente (halitosis) de origen bacteriano",
    ],
    benefits: [
      "Freno definitivo a la pérdida de hueso de soporte",
      "Eliminación total del sangrado gingival y del mal aliento",
      "Conservación duradera de los dientes en boca",
      "Impacto preventivo clave en la salud cardiovascular y diabetes",
    ],
    technology: [
      "Sonda periodontal milimetrada de precisión",
      "Aparato de ultrasonidos piezoeléctricos indoloros",
      "Test microbiológico de patógenos anaerobios",
      "Fármacos antimicrobianos de liberación local",
    ],
    ctaText: "Solicitar Estudio Periodontal",
    ctaParam: "periodoncia",
    icon: Activity,
  },
];

const methodologySteps = [
  {
    number: "01",
    title: "Diagnóstico 3D y evaluación médica global",
    description:
      "Evaluación exhaustiva por la Dra. Pilar Vara. Realizamos radiología tridimensional CBCT de baja dosis, escaneo intraoral 3D y análisis de tu historial médico para identificar la causa real del problema.",
    tag: "Diagnóstico Médico",
  },
  {
    number: "02",
    title: "Planificación digital personalizada y presupuesto transparente",
    description:
      "Diseño asistido por ordenador con simulación virtual. Te explicamos cada fase con claridad absoluta y te entregamos un presupuesto cerrado, transparente y sin costes sorpresa.",
    tag: "Planificación 3D",
  },
  {
    number: "03",
    title: "Ejecución con mínima invasión y confort sin dolor",
    description:
      "Intervención con anestesia local de última generación y técnicas microscópicas de mínima agresión tisular. Nos aseguramos de que no sientas molestias durante ningún procedimiento.",
    tag: "Tratamiento Indoloro",
  },
  {
    number: "04",
    title: "Mantenimiento y seguimiento continuo",
    description:
      "Pautas de cuidado individualizadas, controles periódicos de control y revisiones de garantía clínica para asegurar que los resultados se mantengan impecables durante décadas.",
    tag: "Garantía Clínica",
  },
];

export default function TratamientosPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "Clínica Médico-Dental Pilar Vara",
    image: "https://pilarvara.com/images/treatments-hero.webp",
    medicalSpecialty: [
      "Dentistry",
      "Orthodontics",
      "Periodontics",
      "Prosthodontics",
      "Oral and Maxillofacial Surgery",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Oviedo",
      addressRegion: "Asturias",
      addressCountry: "ES",
    },
    telephone: "+34985272813",
    description:
      "Tratamientos odontológicos avanzados en Oviedo: implantes dentales, ortodoncia invisible, carillas estéticas, endodoncia y periodoncia con tecnología 3D.",
  };

  return (
    <div className="w-full bg-white text-[#0a0a0a] font-sans selection:bg-neutral-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
        {/* =========================================================
            SECTION 1: HERO SECTION
            Apple Aesthetic: Clean white, text-left, visual-right,
            Horizontal fade gradient mask
           ========================================================= */}
        <Hero
          title="Tratamientos de vanguardia con diagnóstico médico integral."
          description="En nuestra clínica en Oviedo combinamos la experiencia de la Dra. Pilar Vara con la tecnología más avanzada para ofrecerte soluciones precisas, duraderas y sin dolor."
          primaryCta={{
            label: "Solicitar Valoración",
            href: "/contacto",
          }}
          secondaryCta={{
            label: "Urgencias Dentales",
            href: "/urgencias",
          }}
          imageSrc="/images/treatments-hero.webp"
          imageAlt="Alineadores de ortodoncia invisible y estética dental de alta precisión"
        />

        {/* =========================================================
            SECTION 2: QUICK SPECIALTY ANCHOR NAVIGATION BAR (STICKY)
           ========================================================= */}
        <SpecialtyNav />

        {/* =========================================================
            SECTION 3: DETAILED SECTIONS FOR EACH OF THE 6 SPECIALTIES
           ========================================================= */}
        <div className="space-y-0">
          {specialtiesData.map((spec, index) => {
            const Icon = spec.icon;
            const isEven = index % 2 === 0;

            return (
              <section
                key={spec.id}
                id={spec.id}
                className={`py-20 lg:py-28 border-b border-[#e5e7eb] scroll-mt-36 transition-colors ${
                  isEven ? "bg-white" : "bg-neutral-50/50"
                }`}
              >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  {/* Specialty Header & Photography Visual */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
                    {/* Left Column: Category, Title, Subtitle, Description */}
                    <div className="lg:col-span-7 space-y-4">
                      <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 block">
                        {spec.category}
                      </span>

                      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#0a0a0a]">
                        {spec.title}
                      </h2>

                      <p className="text-lg text-neutral-800 font-medium leading-snug">
                        {spec.subtitle}
                      </p>

                      <p className="text-neutral-600 text-base leading-relaxed">
                        {spec.description}
                      </p>
                    </div>

                    {/* Right Column: High-Resolution Clinical Photography */}
                    <div className="lg:col-span-5">
                      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#e5e7eb] bg-neutral-100 shadow-sm">
                        <Image
                          src={spec.imageSrc}
                          alt={spec.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          className="object-cover object-center hover:scale-[1.02] transition-transform duration-500 ease-out"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Core Clinical Treatments Points */}
                  <div className="mb-12 bg-white rounded-2xl border border-[#e5e7eb] p-6 sm:p-8 shadow-sm">
                    <div className="flex items-center gap-2 mb-6 text-xs font-semibold uppercase tracking-wider text-neutral-800">
                      <Icon className="w-4 h-4 text-neutral-700" />
                      <span>Protocolos Clínicos Destacados</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {spec.bullets.map((bullet, bIndex) => (
                        <div key={bIndex} className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-neutral-100 flex items-center justify-center mt-0.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-neutral-900" />
                          </div>
                          <p className="text-sm sm:text-base text-neutral-700 leading-normal">
                            {bullet}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical & Patient Pillars (Indicaciones, Beneficios, Tecnología) */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    {/* Indicaciones */}
                    <div className="p-6 rounded-xl border border-[#e5e7eb] bg-white space-y-4">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-700">
                        <ScanFace className="w-4 h-4 text-neutral-500" />
                        <h3>Indicaciones Clínicas</h3>
                      </div>
                      <ul className="space-y-2.5 text-sm text-neutral-600">
                        {spec.indications.map((ind, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-neutral-400 mt-0.5">•</span>
                            <span>{ind}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Beneficios */}
                    <div className="p-6 rounded-xl border border-[#e5e7eb] bg-white space-y-4">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-700">
                        <Award className="w-4 h-4 text-neutral-500" />
                        <h3>Beneficios para el Paciente</h3>
                      </div>
                      <ul className="space-y-2.5 text-sm text-neutral-600">
                        {spec.benefits.map((ben, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-neutral-400 mt-0.5">•</span>
                            <span>{ben}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tecnología */}
                    <div className="p-6 rounded-xl border border-[#e5e7eb] bg-white space-y-4">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-700">
                        <Cpu className="w-4 h-4 text-neutral-500" />
                        <h3>Tecnología Aplicada</h3>
                      </div>
                      <ul className="space-y-2.5 text-sm text-neutral-600">
                        {spec.technology.map((tech, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-neutral-400 mt-0.5">•</span>
                            <span>{tech}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Direct Button to Schedule this specialty */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-[#e5e7eb]">
                    <div className="text-xs text-neutral-500">
                      Primera consulta diagnóstica con la Dra. Pilar Vara en Oviedo.
                    </div>
                    <Link
                      href={`/contacto?especialidad=${spec.ctaParam}`}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0a0a0a] text-white text-xs font-medium hover:bg-neutral-800 transition-colors shadow-sm"
                    >
                      <span>{spec.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* =========================================================
            SECTION 4: METODOLOGÍA DE TRABAJO EN 4 PASOS
           ========================================================= */}
        <section className="py-20 lg:py-28 bg-white border-b border-[#e5e7eb]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 block mb-3">
                Protocolo Clínico y Rigor Médico
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#0a0a0a] mb-4">
                Metodología de trabajo en 4 pasos.
              </h2>
              <p className="text-base sm:text-lg text-neutral-600">
                Cada sonrisa es única. Seguimos un riguroso protocolo clínico donde la precisión tecnológica se une a la cercanía humana para garantizar resultados fiables y confortables.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {methodologySteps.map((step) => (
                <div
                  key={step.number}
                  className="relative p-7 rounded-2xl border border-[#e5e7eb] bg-white flex flex-col justify-between hover:border-neutral-400 transition-colors duration-300 group shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-3xl sm:text-4xl font-light text-neutral-300 font-mono tracking-tighter group-hover:text-neutral-900 transition-colors">
                        {step.number}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-neutral-100 text-neutral-700 border border-neutral-200">
                        {step.tag}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[#0a0a0a] leading-snug">
                      {step.title}
                    </h3>

                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-neutral-100 flex items-center text-xs text-neutral-500 group-hover:text-neutral-900 transition-colors gap-1.5 font-medium">
                    <span>Fase {step.number}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 5: FAQ INTERACTIVO (PREGUNTAS FRECUENTES)
           ========================================================= */}
        <section className="py-20 lg:py-28 bg-neutral-50/40 border-b border-[#e5e7eb]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Transparencia & Dudas Clínicas
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0a0a0a]">
                Preguntas frecuentes sobre nuestros tratamientos
              </h2>
              <p className="text-sm sm:text-base text-neutral-600">
                Resolvemos las dudas más habituales de nuestros pacientes sobre procedimientos, tiempos y confort.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#e5e7eb] p-6 sm:p-10 shadow-sm">
              <FaqAccordion />

              <div className="mt-8 pt-8 border-t border-[#e5e7eb] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                <div>
                  <p className="text-sm font-medium text-neutral-900">¿Tienes alguna otra consulta médica o personal?</p>
                  <p className="text-xs text-neutral-500">Nuestro equipo clínico responderá a tus preguntas sin compromiso.</p>
                </div>
                <Link
                  href="/contacto"
                  className="px-5 py-2.5 rounded-full border border-[#e5e7eb] text-xs font-medium text-neutral-800 hover:bg-neutral-50 hover:border-neutral-400 transition-all inline-flex items-center gap-1.5"
                >
                  <span>Escribir una consulta</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 6: FINAL CTA SECTION
           ========================================================= */}
        <section className="py-20 lg:py-28 bg-white text-[#0a0a0a]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl border border-[#e5e7eb] bg-gradient-to-b from-neutral-50 to-white p-8 sm:p-12 lg:p-16 overflow-hidden shadow-sm text-center max-w-4xl mx-auto">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#e5e7eb] text-xs font-medium text-neutral-700 shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-neutral-900" />
                  <span>Atención médica personalizada en el centro de Oviedo</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#0a0a0a] max-w-2xl mx-auto leading-tight">
                  Tu salud bucodental en manos de especialistas de confianza.
                </h2>

                <p className="text-base sm:text-lg text-neutral-600 max-w-xl mx-auto leading-relaxed">
                  Pide tu cita diagnóstica en nuestra clínica. Te escuchamos, analizamos tu caso con radiología 3D y te ofrecemos un plan claro, ético y sin sorpresas.
                </p>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                  <Link
                    href="/contacto"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#0a0a0a] text-white text-sm font-medium hover:bg-neutral-800 transition-all shadow-sm active:scale-[0.98]"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Pedir Cita Online</span>
                  </Link>

                  <a
                    href="tel:985272813"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#e5e7eb] bg-white text-[#0a0a0a] text-sm font-medium hover:bg-neutral-50 transition-all active:scale-[0.98]"
                  >
                    <Phone className="w-4 h-4 text-neutral-600" />
                    <span>Llamar: 985 27 28 13</span>
                  </a>
                </div>

                <div className="pt-8 border-t border-[#e5e7eb] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-neutral-500 max-w-xl mx-auto">
                  <div className="flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-neutral-700" />
                    <span>Diagnóstico 3D completo</span>
                  </div>
                  <div className="flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-neutral-700" />
                    <span>Financiación a medida</span>
                  </div>
                  <div className="flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-neutral-700" />
                    <span>Atención de urgencias</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
    </div>
  );
}
