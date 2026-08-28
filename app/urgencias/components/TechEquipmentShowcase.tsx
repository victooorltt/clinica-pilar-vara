import { 
  Scan, 
  Wrench, 
  Dna, 
  HeartPulse, 
  Zap, 
  Activity, 
  CheckCircle,
  Cpu
} from "lucide-react";

interface TechItem {
  id: string;
  name: string;
  badge: string;
  roleInEmergency: string;
  description: string;
  clinicalImpact: string;
  icon: any;
}

const emergencyEquipment: TechItem[] = [
  {
    id: "cbct",
    name: "Ortopantomografía Digital & Scanner 3D CBCT",
    badge: "Diagnóstico Tridimensional Inmediato",
    roleInEmergency: "Visualización anatómica en minutos",
    description:
      "Diagnóstico radiográfico tridimensional en el acto para detectar fracturas radiculares invisibles, abscesos ocultos o infecciones óseas periapicales complejas.",
    clinicalImpact: "Emisión de dosis ultrabaja de radiación y cortes tomográficos milimétricos que eliminan cualquier margen de duda diagnóstica.",
    icon: Scan,
  },
  {
    id: "endodoncia",
    name: "Motor de Endodoncia Rotatoria Inteligente",
    badge: "Alivio del Dolor Insoportable",
    roleInEmergency: "Tratamiento indoloro de la pulpa dental",
    description:
      "Alivio inmediato y desvitalización indolora ante pulpitis aguda severa o dolor pulpar que no cede a fármacos convencionales.",
    clinicalImpact: "Localizador de ápice digital integrado para un sellado estéril de conductos con máxima precisión y confort sin molestias.",
    icon: Zap,
  },
  {
    id: "prgf",
    name: "Centrifugadora de Factores de Crecimiento (PRGF - Endoret)",
    badge: "Medicina Biológica Regenerativa",
    roleInEmergency: "Bio-cicatrización acelerada",
    description:
      "Acelera la coagulación, regeneración de tejidos blandos y cicatrización ósea en cirugías urgentes o reimplantaciones mediante tecnología plasmática autóloga.",
    clinicalImpact: "Reduce la inflamación postoperatoria a más de la mitad y minimiza el riesgo de infección bacteriana tras la urgencia.",
    icon: Dna,
  },
  {
    id: "laser",
    name: "Láser Quirúrgico de Diodo",
    badge: "Hemostasia y Desinfección Profunda",
    roleInEmergency: "Coagulación y bioestimulación tisular",
    description:
      "Desinfección bacteriana profunda en conductos y tejidos, hemostasia rápida ante hemorragias activas y tratamiento analgésico inmediato de aftas o heridas.",
    clinicalImpact: "Corte y cauterización atérmica sin sangrado, favoreciendo una recuperación sin puntos de sutura en casos seleccionados.",
    icon: Activity,
  },
  {
    id: "desfibrilador",
    name: "Desfibrilador Semiautomático (DEA) Homologado",
    badge: "Espacio Cardioprotegido Certificado",
    roleInEmergency: "Soporte vital y seguridad absoluta",
    description:
      "Instalaciones equipadas y homologadas como Espacio Cardioprotegido para máxima seguridad vital del paciente durante cualquier intervención de urgencia.",
    clinicalImpact: "Equipo médico entrenado en soporte vital básico y resucitación cardiopulmonar para tranquilidad médica total.",
    icon: HeartPulse,
  },
  {
    id: "implantes",
    name: "Motor Quirúrgico de Cirugía e Implantes",
    badge: "Cirugía Reconstructiva de Urgencia",
    roleInEmergency: "Resolución de pérdidas traumáticas",
    description:
      "Para cirugías reconstructivas inmediatas o reposición guiada ante pérdidas traumáticas de piezas dentales en accidentes o fracturas no restaurables.",
    clinicalImpact: "Torque milimétrico controlado por ordenador que preserva la integridad del hueso alveolar residual en el momento crítico.",
    icon: Wrench,
  },
];

export default function TechEquipmentShowcase() {
  return (
    <section className="py-16 lg:py-24 bg-neutral-50/50 border-b border-[#e5e7eb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-xs font-semibold text-neutral-800 uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5 text-neutral-600" />
            <span>Infraestructura Clínica Propia en Oviedo</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0a0a0a]">
            Tecnología médica hospitalaria para resolver cualquier emergencia
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed">
            Disponemos de quirófano dental propio y maquinaria diagnóstica de última generación en el mismo centro. 
            Sin desplazamientos a laboratorios ni esperas para radiografías externas.
          </p>
        </div>

        {/* Equipment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {emergencyEquipment.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-[#e5e7eb] p-6 sm:p-7 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-neutral-100 border border-neutral-200 flex items-center justify-center text-[#0a0a0a]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold text-neutral-500 bg-neutral-100/80 px-2.5 py-1 rounded-full border border-neutral-200/50">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0a0a0a] tracking-tight mb-2">
                    {item.name}
                  </h3>

                  <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
                    {item.roleInEmergency}
                  </p>

                  <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-100 flex items-start gap-2 text-xs text-neutral-600 bg-neutral-50/70 p-3 rounded-xl">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="leading-snug">{item.clinicalImpact}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Reassurance Callout Box */}
        <div className="mt-12 rounded-2xl bg-white border border-[#e5e7eb] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-base font-bold text-[#0a0a0a]">
              ¿Por qué es crucial contar con toda la tecnología en la misma clínica?
            </h4>
            <p className="text-xs sm:text-sm text-neutral-600 max-w-2xl">
              En una urgencia dental, cada minuto cuenta. Al tener el Scanner CBCT y el quirófano en la 3ª planta de Avenida de Colón 16, realizamos el diagnóstico y el tratamiento en una única visita.
            </p>
          </div>
          <a
            href="tel:985272813"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0a0a0a] text-white text-xs sm:text-sm font-semibold hover:bg-neutral-800 transition-colors shrink-0 shadow-xs"
          >
            <span>Consultar Disponibilidad</span>
          </a>
        </div>

      </div>
    </section>
  );
}
