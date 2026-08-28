"use client";

import { useState } from "react";
import { 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Clock, 
  Phone, 
  Flame, 
  Activity, 
  ShieldAlert, 
  Sparkles,
  ChevronDown
} from "lucide-react";

interface EmergencyCard {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  urgencyLevel: string;
  urgencyColor: string;
  timeWindow: string;
  icon: any;
  whatToDo: string[];
  whatToAvoid: string[];
  clinicalNote: string;
}

const emergencyGuides: EmergencyCard[] = [
  {
    id: "pulpitis",
    category: "Dolor Agudo",
    title: "Dolor dental agudo o flemón (Pulpitis Aguda)",
    subtitle: "Dolor pulsátil e intenso que se agrava al tumbarse o con cambios térmicos bruscos.",
    urgencyLevel: "Atención el mismo día",
    urgencyColor: "bg-amber-100 text-amber-900 border-amber-200",
    timeWindow: "Alivio urgente de 2 a 6 horas",
    icon: Flame,
    whatToDo: [
      "Tomar analgésicos o antiinflamatorios pautados previamente por tu médico u odontólogo (como paracetamol o ibuprofeno, según prescripción).",
      "Aplicar frío local externo en la mejilla envuelto en un paño fino durante intervalos de 10-15 minutos para disminuir la congestión vascular.",
      "Mantener la cabeza ligeramente elevada con dos almohadas al recostarse para disminuir la presión pulsátil en la cabeza.",
      "Enjuagar con suavidad con agua tibia y una pizca de sal si hay restos de alimentos atrapados entre los dientes.",
      "Llamar de inmediato a la clínica para programar la apertura cameral o desvitalización indolora con motor de endodoncia."
    ],
    whatToAvoid: [
      "NUNCA colocar una pastilla de aspirina directamente sobre la encía o el diente; provocará una quemadura química ácida severa en la mucosa.",
      "NUNCA aplicar calor externo (paños calientes o mantas térmicas en la cara); el calor vasodilata, estimula la proliferación bacteriana y acelera el flemón.",
      "NO automedicarse con antibióticos sin diagnóstico clínico previo. Los antibióticos no quitan el dolor pulpar por sí solos y generan resistencias bacterianas.",
      "Evitar alimentos muy fríos, excesivamente calientes, ácidos o duros en el lado afectado."
    ],
    clinicalNote: "En la clínica realizamos diagnóstico con Scanner 3D CBCT para localizar el conducto infectado y aplicamos anestesia de alta potencia para eliminar el dolor de raíz en minutos."
  },
  {
    id: "avulsion",
    category: "Traumatismo Dental",
    title: "Diente roto o caído por golpe (Avulsión Traumática)",
    subtitle: "Pérdida accidental completa del diente fuera de su alveolo por un impacto o caída.",
    urgencyLevel: "Tiempo crítico: < 60 minutos",
    urgencyColor: "bg-red-100 text-red-900 border-red-200",
    timeWindow: "Los primeros 30-60 min son vitales",
    icon: Activity,
    whatToDo: [
      "Localizar el diente inmediatamente. Sujetarlo SIEMPRE por la corona blanca visible; NUNCA toques la raíz.",
      "Si el diente está sucio por tierra, enjuagarlo durante máximo 10 segundos bajo un hilo suave de suero fisiológico o leche. No frotar.",
      "Medio de transporte vital: Conservar el diente sumergido en un vaso de leche entera fría, solución salina o dentro de la propia boca (bajo la lengua o entre la mejilla y la encía) si el paciente está consciente.",
      "Si el diente solo se ha fracturado, recoge todos los fragmentos posibles y transpórtalos igualmente en suero o leche.",
      "Acudir urgentemente a la clínica. La probabilidad de reimplantación y revascularización exitosa supera el 85% si se atiende dentro de la primera hora."
    ],
    whatToAvoid: [
      "NUNCA tocar, raspar ni cepillar la raíz del diente. Las células del ligamento periodontal son microscópicas y extremadamente frágiles.",
      "NUNCA desinfectar el diente con alcohol, agua oxigenada, jabón o lejía.",
      "NO dejar que el diente se seque al aire ni envolverlo en servilletas de papel o gasas secas.",
      "NO intentar forzar la reintroducción del diente si se trata de un diente de leche (dientes temporales en niños pequeños), ya que podría dañarse el germen del diente permanente definitivo."
    ],
    clinicalNote: "Contamos con motor de microcirugía e implantes y tecnología de regeneración tisular PRGF para ferulizar o recuperar la pieza de inmediato."
  },
  {
    id: "hemorragia",
    category: "Sangrado",
    title: "Sangrado excesivo o hemorragia postextracción",
    subtitle: "Salida continua de sangre tras una cirugía oral, extracción dental o herida traumática.",
    urgencyLevel: "Prioridad Inmediata",
    urgencyColor: "bg-red-100 text-red-900 border-red-200",
    timeWindow: "Compresión obligatoria 30-45 min",
    icon: ShieldAlert,
    whatToDo: [
      "Colocar una gasa estéril doblada directamente sobre el punto exacto del sangrado y morderla con firmeza y presión constante durante 30 a 45 minutos continuos sin retirarla.",
      "Si no dispones de gasas, puedes utilizar una bolsita de té negro ligeramente humedecida en agua fría: el ácido tánico del té es un hemostático natural potente que favorece la coagulación.",
      "Permanecer sentado y mantener la cabeza erguida (no tumbarse en posición horizontal plana para reducir la presión venosa cefálica).",
      "Aplicar frío externo intermitente en la zona mandibular para contraer los vasos sanguíneos.",
      "Si tras 45 minutos de presión firme el sangrado no cesa o empapa varias gasas rápidamente, llámanos para hemostasia clínica con Láser Diodo."
    ],
    whatToAvoid: [
      "NUNCA enjuagarse la boca ni escupir repetidamente. El movimiento de succión y enjuague desprende y destruye el coágulo en formación.",
      "NO tomar bebidas calientes, alcohol ni comidas sólidas o crujientes durante las primeras 24 horas.",
      "NO fumar ni usar vapeadores durante al menos 48-72 horas: el calor y la presión negativa desestabilizan el coágulo y provocan alveolitis seca muy dolorosa.",
      "Evitar realizar esfuerzos físicos intensos, levantar peso o agacharse bruscamente."
    ],
    clinicalNote: "Disponemos de Láser de Diodo de coagulación instantánea y centrifugadora PRGF para sellado vascular y regeneración hemostática de urgencia."
  },
  {
    id: "ortodoncia",
    category: "Ortodoncia y Prótesis",
    title: "Urgencia con ortodoncia, brackets o prótesis despegadas",
    subtitle: "Alambre punzante que clava la mejilla, bracket suelto o desprendimiento de funda o corona.",
    urgencyLevel: "Atención preferente en 24h",
    urgencyColor: "bg-blue-100 text-blue-900 border-blue-200",
    timeWindow: "Alivio y ajuste en el mismo día",
    icon: Sparkles,
    whatToDo: [
      "Alambre o arco suelto que pincha: Secar la zona con un bastoncillo y colocar una bolita de cera protectora de ortodoncia cubriendo el extremo punzante.",
      "Si no dispones de cera, puedes usar provisionalmente un trocito de algodón limpio o cera de queso blando para aislar el roce mientras nos llamas.",
      "Bracket despegado: Si aún continúa fijado al arco metálico, no tires de él. Cúbrelo con cera para que no gire ni moleste.",
      "Corona o funda despegada: Consérvala limpia y seca en una cajita. Si encaja perfectamente sin dolor, puedes colocarla suavemente con un poco de vaselina o pasta de dientes neutra para no tragarla.",
      "Contactar con la clínica para recolocar el bracket o recementar la prótesis con adhesivos clínicos definitivos."
    ],
    whatToAvoid: [
      "NUNCA utilizar pegamentos industriales, cianocrilato (Super Glue) ni adhesivos domésticos para pegar coronas o brackets. Son tóxicos, destruyen el diente y hacen imposible su restauración posterior.",
      "NO cortar el alambre punzante con tijeras o alicates oxidados de casa; corres el riesgo de aspirar el fragmento metálico o provocar heridas profundas.",
      "NO intentar doblar brackets con herramientas caseras ni forzar la estructura de prótesis esqueléticas.",
      "Evitar alimentos pegajosos como chicles, caramelos o frutos secos duros que puedan fracturar los aparatos."
    ],
    clinicalNote: "Ajustamos y recolocamos cualquier tipo de aparatología de ortodoncia invisible, brackets de zafiro o metálicos y prótesis cerámicas en el acto."
  }
];

export default function FirstAidGuide() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<string>("pulpitis");

  const categories = [
    { id: "all", label: "Todas las Urgencias" },
    { id: "pulpitis", label: "Dolor Agudo / Flemón" },
    { id: "avulsion", label: "Golpe / Diente Caído" },
    { id: "hemorragia", label: "Sangrado Dental" },
    { id: "ortodoncia", label: "Ortodoncia / Prótesis" },
  ];

  const filteredGuides = activeTab === "all" 
    ? emergencyGuides 
    : emergencyGuides.filter(g => g.id === activeTab);

  return (
    <section className="py-16 lg:py-24 bg-white border-b border-[#e5e7eb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-xs font-semibold text-neutral-800 uppercase tracking-wider">
            <AlertCircle className="w-3.5 h-3.5 text-neutral-600" />
            <span>Guía Clínica de Primeros Auxilios</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0a0a0a]">
            ¿Qué hacer y qué evitar antes de llegar a la clínica?
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed">
            Las primeras acciones tras una emergencia dental determinan el éxito del tratamiento. 
            Consulta nuestras pautas médicas oficiales mientras nos contactas telefónicamente.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-150 ${
                activeTab === cat.id
                  ? "bg-[#0a0a0a] text-white shadow-xs"
                  : "bg-neutral-100 hover:bg-neutral-200/80 text-neutral-700 border border-neutral-200/70"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Emergency Cards Grid */}
        <div className="space-y-6">
          {filteredGuides.map((guide) => {
            const IconComponent = guide.icon;
            const isExpanded = expandedId === guide.id || activeTab !== "all";

            return (
              <div
                key={guide.id}
                className="rounded-2xl border border-[#e5e7eb] bg-white shadow-xs overflow-hidden transition-all duration-200 hover:border-neutral-300"
              >
                {/* Header of Card */}
                <div 
                  onClick={() => setExpandedId(expandedId === guide.id ? "" : guide.id)}
                  className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-neutral-50/50 transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-neutral-100 border border-neutral-200 flex items-center justify-center shrink-0 text-[#0a0a0a]">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-1">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${guide.urgencyColor}`}>
                          {guide.urgencyLevel}
                        </span>
                        <span className="text-xs text-neutral-500 font-medium flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {guide.timeWindow}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#0a0a0a] tracking-tight">
                        {guide.title}
                      </h3>
                      <p className="text-sm text-neutral-600 mt-1 max-w-2xl">
                        {guide.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
                    <a
                      href="tel:985272813"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-neutral-900 text-white hover:bg-neutral-800 transition-colors shadow-xs"
                      title="Llamar para esta urgencia"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Avisar Clínica</span>
                    </a>
                    <button
                      type="button"
                      aria-label="Expandir o contraer instrucciones"
                      className="w-9 h-9 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600 hover:text-black transition-transform"
                    >
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                </div>

                {/* Expanded Content: What To Do vs What To Avoid */}
                {isExpanded && (
                  <div className="border-t border-[#e5e7eb] px-6 sm:px-8 py-6 bg-neutral-50/40">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                      
                      {/* Column 1: QUÉ HACER */}
                      <div className="rounded-xl p-5 bg-white border border-emerald-200/80 shadow-2xs space-y-4">
                        <div className="flex items-center gap-2.5 text-emerald-800 pb-2 border-b border-emerald-100">
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                          <h4 className="text-sm font-bold uppercase tracking-wider">
                            Qué hacer de inmediato (Recomendado)
                          </h4>
                        </div>
                        <ul className="space-y-3 text-sm text-neutral-700">
                          {guide.whatToDo.map((item, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center text-xs font-semibold shrink-0 mt-0.5">
                                {i + 1}
                              </span>
                              <span className="leading-relaxed">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Column 2: QUÉ EVITAR */}
                      <div className="rounded-xl p-5 bg-white border border-red-200/80 shadow-2xs space-y-4">
                        <div className="flex items-center gap-2.5 text-red-800 pb-2 border-b border-red-100">
                          <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                          <h4 className="text-sm font-bold uppercase tracking-wider">
                            Qué evitar estrictamente (Peligroso)
                          </h4>
                        </div>
                        <ul className="space-y-3 text-sm text-neutral-700">
                          {guide.whatToAvoid.map((item, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="w-5 h-5 rounded-full bg-red-50 text-red-700 border border-red-200 flex items-center justify-center text-xs font-semibold shrink-0 mt-0.5">
                                ✕
                              </span>
                              <span className="leading-relaxed">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>

                    {/* Clinical Note Footer */}
                    <div className="mt-5 p-4 rounded-xl bg-neutral-100/80 border border-neutral-200/80 flex items-start gap-3 text-xs text-neutral-700">
                      <AlertCircle className="w-4 h-4 text-neutral-600 shrink-0 mt-0.5" />
                      <p>
                        <strong className="text-[#0a0a0a]">Respaldo Clínico Especializado: </strong>
                        {guide.clinicalNote}
                      </p>
                    </div>

                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
