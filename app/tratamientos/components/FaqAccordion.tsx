"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

const faqs: FaqItem[] = [
  {
    category: "Implantología",
    question: "¿Duelen los implantes dentales?",
    answer:
      "En absoluto. La intervención se realiza bajo anestesia local de última generación de alta eficacia, por lo que el procedimiento en quirófano es totalmente indoloro. Además, en la Clínica de la Dra. Pilar Vara empleamos técnicas de microcirugía guiada por ordenador mínimamente invasivas y factores de crecimiento (PRGF / Endoret) extraídos de la sangre del propio paciente. Este enfoque biológico minimiza la inflamación y asegura un postoperatorio muy confortable, con leves molestias perfectamente controlables con analgésicos convencionales durante las primeras 24-48 horas.",
  },
  {
    category: "Ortodoncia",
    question: "¿Cuánto dura el tratamiento con ortodoncia invisible?",
    answer:
      "La duración del tratamiento depende del grado de corrección que requiera tu boca. Para casos leves de alineación estética anterior o pequeñas recidivas, el tiempo suele oscilar entre 6 y 9 meses. En casos moderados o complejos que implican corregir la mordida u oclusión funcional, el periodo habitual es de 12 a 18 meses. Antes de comenzar, mediante el escaneado intraoral 3D y el estudio biomecánico digital, te mostramos una simulación tridimensional exacta del resultado final y el número preciso de alineadores previstos.",
  },
  {
    category: "Estética Dental",
    question: "¿Qué diferencia hay entre una carilla de porcelana y una de composite?",
    answer:
      "La diferencia radica en el material, la durabilidad y el método de elaboración. Las carillas de porcelana (o disilicato de litio) se confeccionan de forma personalizada en laboratorio dental tras un diseño digital minucioso; ofrecen la máxima translucidez, mimetismo óptico y una estabilidad de color insuperable frente al café o tabaco, con una durabilidad superior a los 15-20 años. Las carillas de composite se modelan artesanalmente en clínica en una sola sesión, siendo una opción más rápida, económica y fácilmente reparable, aunque precisan de pulidos periódicos para mantener su brillo a largo plazo.",
  },
  {
    category: "Financiación y Pagos",
    question: "¿Se pueden financiar los tratamientos?",
    answer:
      "Sí. En Clínica Pilar Vara defendemos que el acceso a una salud bucodental de excelencia debe ser cómodo y sin barreras. Ponemos a tu disposición planes de financiación personalizados y flexibles de hasta 24 o 36 meses, incluyendo opciones sin intereses en plazos concertados. Tramitamos la solicitud directamente en la clínica de forma ágil, confidencial y sin papeleo innecesario, adaptando las cuotas mensuales a tus preferencias.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First open by default

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="divide-y divide-[#e5e7eb] border-y border-[#e5e7eb]">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className="py-6 transition-colors">
            <button
              type="button"
              onClick={() => toggle(index)}
              className="w-full flex items-start justify-between text-left gap-4 group focus:outline-none"
              aria-expanded={isOpen}
            >
              <div className="space-y-1">
                <span className="text-[11px] font-semibold tracking-wider uppercase text-neutral-400">
                  {faq.category}
                </span>
                <h3 className="text-lg sm:text-xl font-medium tracking-tight text-[#0a0a0a] group-hover:text-neutral-600 transition-colors">
                  {faq.question}
                </h3>
              </div>
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full border border-[#e5e7eb] flex items-center justify-center transition-all duration-300 ${
                  isOpen ? "bg-[#0a0a0a] text-white border-[#0a0a0a] rotate-180" : "bg-white text-neutral-600 group-hover:border-neutral-400"
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </div>
            </button>

            {isOpen && (
              <div className="mt-4 pt-2 pr-8 text-neutral-600 text-sm sm:text-base leading-relaxed animate-fadeIn">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
