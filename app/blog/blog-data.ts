export interface BlogCallout {
  title: string;
  text: string;
  type?: "clinical" | "warning" | "takeaway";
}

export interface BlogSection {
  heading: string;
  subheading?: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: BlogCallout;
}

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: "Salud Bucal" | "Implantes" | "Estética" | "Tecnología Médica";
  publishDate: string;
  isoDate: string;
  readingTime: string;
  coverImage: string;
  coverAlt: string;
  author: {
    name: string;
    role: string;
    image: string;
    credentials: string;
    colegiado: string;
  };
  sections: BlogSection[];
  tags: string[];
  metaDescription: string;
}

export const AUTHOR_DRA_PILAR: BlogPost["author"] = {
  name: "Dra. Pilar Vara",
  role: "Directora Médica · Especialista en Cirugía Oral y Estética",
  image: "/images/dra-pilar-vara.webp",
  credentials: "Doctora en Medicina y Cirugía por la Universidad de Oviedo · Licenciada en Odontología",
  colegiado: "Col. Médico de Asturias nº 33/05421 · Col. Odontólogos nº 33000845",
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "el-alzheimer-revelado-en-el-dentista-la-clave-esta-en-la-salud-bucal",
    title: "El Alzhéimer revelado en el dentista: la clave está en la salud bucal",
    subtitle: "La relación neurobiológica y bidireccional entre la periodontitis crónica y la degeneración cerebral.",
    excerpt:
      "En España el Alzhéimer afecta a unas 800.000 personas. Investigaciones en Science Advances demuestran la presencia de Porphyromonas gingivalis en el cerebro de pacientes afectados. La Dra. Pilar Vara analiza el eje boca-cerebro.",
    category: "Salud Bucal",
    publishDate: "14 de Febrero, 2026",
    isoDate: "2026-02-14",
    readingTime: "6 min de lectura",
    coverImage: "/images/alzheimer-salud-bucal.webp",
    coverAlt: "Conexión neurobiológica entre bacterias orales y neuroinflamación cerebral",
    author: AUTHOR_DRA_PILAR,
    tags: ["Periodoncia", "Medicina Oral", "Neurociencia", "Prevención", "Salud Sistémica"],
    metaDescription:
      "Descubre cómo la periodontitis crónica y la bacteria Porphyromonas gingivalis impactan en el Alzhéimer. La Dra. Pilar Vara explica la prevención bucodental en Oviedo.",
    sections: [
      {
        heading: "El hallazgo de Science Advances y la bacteria Porphyromonas gingivalis",
        paragraphs: [
          "Durante décadas, la comunidad científica consideró la enfermedad de Alzhéimer como una patología exclusivamente confinada al sistema nervioso central, caracterizada por la agregación anómala de péptidos beta-amiloides y ovillos de proteína tau. Sin embargo, un histórico estudio publicado en la prestigiosa revista Science Advances ha marcado un punto de inflexión al demostrar la presencia inequívoca de Porphyromonas gingivalis —la bacteria patógena predominante en la periodontitis crónica del adulto— en muestras cerebrales de personas diagnosticadas con Alzhéimer.",
          "Las gingipaínas, enzimas proteolíticas tóxicas secretadas por este microorganismo oral, fueron halladas en niveles directamente proporionales a la severidad de la degeneración cortical. Esto sugiere que las bacterias que residen en las bolsas periodontales no se limitan a destruir encías y hueso alveolar, sino que viajan por el torrente circulatorio sistémico y penetran la barrera hematoencefálica.",
        ],
        callout: {
          title: "Clave Clínica de la Dra. Pilar Vara",
          text: "La cavidad oral es una ventana abierta a la salud vascular y cerebral. Una periodontitis desatendida mantiene un foco inflamatorio de bajo grado las 24 horas del día durante años, facilitando el paso de endotoxinas hacia órganos vitales.",
          type: "clinical",
        },
      },
      {
        heading: "La relación bidireccional entre inflamación periodontal y neurodegeneración",
        paragraphs: [
          "En España se estima que el Alzhéimer afecta a cerca de 800.000 personas, con proyecciones crecientes debido al envejecimiento demográfico. La periodontitis no es un simple problema estético o local: es una infección bacteriana crónica capaz de desencadenar una cascada inflamatoria sistémica mediante citoquinas proinflamatorias como la Interleucina-1 (IL-1), la Interleucina-6 (IL-6) y el Factor de Necrosis Tumoral alfa (TNF-α).",
          "Cuando estas moléculas y las bacterias orales alcanzan el encéfalo, activan a la microglía (las células inmunitarias del cerebro). Inicialmente, la microglía intenta limpiar las toxinas bacterianas, pero ante un flujo continuo desde la boca, entra en un estado de hiperactivación destructiva, acelerando la pérdida de sinapsis y la muerte neuronal.",
        ],
        bullets: [
          "Translocación hematógena: Sangrado gingival frecuente permite la bacteriemia transitoria durante la masticación o el cepillado.",
          "Ruptura de barrera hematoencefálica: La inflamación crónica debilita las uniones estrechas de los capilares cerebrales.",
          "Neuroinflamación sostenida: La acumulación de gingipaínas favorece la neurotoxicidad y la agregación de tau.",
        ],
      },
      {
        heading: "El papel preventivo de la odontología médica en la consulta",
        paragraphs: [
          "Como médica y odontóloga, en nuestra clínica en Oviedo enfatizamos un enfoque holístico e integrador. La prevención de enfermedades neurodegenerativas debe comenzar desde la salud de las encías. La detección precoz de la periodontitis mediante sondaje milimétrico y radiología digital CBCT de baja radiación permite erradicar colonias subgingivales antes de que causen daños sistémicos.",
          "El tratamiento no es doloroso ni invasivo: mediante desbridamiento subgingival con ultrasonidos piezoeléctricos indoloros y profilaxis guiada por biofilm, logramos devolver el equilibrio al microbioma oral del paciente.",
        ],
        callout: {
          title: "Recomendación Médica de Mantenimiento",
          text: "Si presentas encías enrojecidas, sangrado al cepillarte o antecedentes familiares de demencia neurodegenerativa, una revisión periodontal semestral no solo cuida tus dientes: actúa como una barrera de protección biológica para tu cerebro.",
          type: "takeaway",
        },
      },
    ],
  },
  {
    slug: "que-es-un-blanqueamiento-dental",
    title: "¿Qué es un Blanqueamiento Dental? Procedimientos, duración y consejos clínicos",
    subtitle: "Diferencias biológicas entre tratamientos supervisados por odontólogos y productos comerciales de riesgo.",
    excerpt:
      "El blanqueamiento dental profesional con peróxido de carbamida e hidrógeno activado clínicamente logra devolver el tono luminoso natural al esmalte sin dañarlo. Protocolos de seguridad, dieta blanca y cuidados post-tratamiento explicados por la Dra. Pilar Vara.",
    category: "Estética",
    publishDate: "28 de Enero, 2026",
    isoDate: "2026-01-28",
    readingTime: "5 min de lectura",
    coverImage: "/images/blanqueamiento-dental.webp",
    coverAlt: "Sonrisa radiante con esmalte blanco y encías sanas tras blanqueamiento dental",
    author: AUTHOR_DRA_PILAR,
    tags: ["Estética Dental", "Blanqueamiento", "Esmalte", "Consejos Médicos", "Salud Dental"],
    metaDescription:
      "Guía completa del blanqueamiento dental profesional en Oviedo por la Dra. Pilar Vara: técnicas seguras, mitos sobre el esmalte y cuidados de dieta blanca.",
    sections: [
      {
        heading: "¿En qué consiste realmente el blanqueamiento dental médico?",
        paragraphs: [
          "El blanqueamiento dental no es un proceso abrasivo que 'raspa' la superficie del diente, sino una reacción química de oxidación controlada. Los geles de uso médico, basados en peróxido de hidrógeno o peróxido de carbamida en concentraciones seguras y legisladas, penetran a través de los túbulos de los prismas del esmalte hasta la dentina.",
          "Allí, liberan radicales libres de oxígeno que rompen los enlaces moleculares de los pigmentos cromóforos complejos (moléculas oscuras acumuladas por café, té, vino tinto o el envejecimiento fisiológico), convirtiéndolos en moléculas simples e incoloras que reflejan mayor cantidad de luz.",
        ],
        callout: {
          title: "Alerta Médica: El peligro del carbón activado y kits de internet",
          text: "Los productos blanqueadores 'milagro' vendidos en plataformas online o a base de carbón vegetal actúan como lijas microscópicas: desgastan irreversiblemente la capa de esmalte protector, dejando expuesta la dentina amarillenta e incrementando la sensibilidad de por vida.",
          type: "warning",
        },
      },
      {
        heading: "Protocolo combinado: Clínica + Férulas a medida en casa",
        paragraphs: [
          "En nuestra clínica de Oviedo apostamos por el protocolo combinado, reconocido internacionalmente como el estándar de oro en estética dental por su estabilidad a largo plazo y nula agresión tisular:",
        ],
        bullets: [
          "Fase 1 - Valoración previa obligatoria: Descartar caries activas, restauraciones defectuosas o retracciones gingivales con hipersensibilidad.",
          "Fase 2 - Sesión de clínica con fotopolimerización fría: Aplicación de barrera protectora gingival de silicona médica y gel activado con luz LED de longitud de onda fría para conseguir el salto cromático inicial.",
          "Fase 3 - Tratamiento ambulatorio supervisado: Férulas ultra delgadas termoformadas individualizadas donde el paciente aplica microdosis de gel durante 10 a 14 noches con acompañamiento médico.",
        ],
      },
      {
        heading: "Mantenimiento y la regla de la 'Dieta Blanca'",
        paragraphs: [
          "Durante las primeras 72 horas posteriores al tratamiento, los túbulos del esmalte permanecen ligeramente receptivos a pigmentos externos. Por ello, recomendamos seguir estrictamente la denominada dieta blanca: priorizar alimentos como pescado blanco, arroz, pechuga de pollo, lácteos y agua mineral, prescindiendo temporalmente de café, curry, salsas de tomate, vino tinto y tabaco.",
          "Con una correcta higiene y revisiones periódicas, los resultados del blanqueamiento médico se mantienen estables entre 2 y 5 años, pudiendo realizarse recordatorios ambulatorios muy sencillos sin ningún perjuicio para el diente.",
        ],
        callout: {
          title: "Consejo de la Dra. Pilar Vara",
          text: "Un blanqueamiento bien ejecutado respeta la naturalidad anatómica de tu rostro. No buscamos tonos artificiales opacos, sino un brillo traslúcido y saludable que armonice con tu mirada y tono de piel.",
          type: "takeaway",
        },
      },
    ],
  },
  {
    slug: "que-es-un-implante-dental",
    title: "¿Qué es un Implante Dental? Fases, materiales y durabilidad",
    subtitle: "Cómo sustituir la raíz biológica mediante fijaciones de titanio grado IV y factores de crecimiento PRGF.",
    excerpt:
      "La implantología moderna permite recuperar la masticación firme y la sonrisa fija en un proceso indoloro. Conoce las fases de osteointegración, la técnica de carga inmediata y cómo los factores de crecimiento aceleran la recuperación.",
    category: "Implantes",
    publishDate: "12 de Enero, 2026",
    isoDate: "2026-01-12",
    readingTime: "7 min de lectura",
    coverImage: "/images/implante-dental.webp",
    coverAlt: "Implante dental de titanio médico con corona de zirconio sobre pedestal clínico",
    author: AUTHOR_DRA_PILAR,
    tags: ["Implantes Dentales", "Cirugía Guiada", "Carga Inmediata", "PRGF", "Rehabilitación"],
    metaDescription:
      "Todo lo que necesitas saber sobre implantes dentales en Oviedo: fases quirúrgicas, biointegración en hueso y tecnología de factores de crecimiento por la Dra. Pilar Vara.",
    sections: [
      {
        heading: "Anatomía de una restauración implanto-soportada",
        paragraphs: [
          "Cuando se pierde un diente natural —sea por traumatismo, fractura o enfermedad periodontal avanzada— se destruye no solo la corona visible, sino la raíz biológica anclada al hueso maxilar. Un implante dental es un tornillo milimétrico de titanio puro comercialmente grado IV o aleación de titanio-zirconio que actúa como sustituto biocompatible de dicha raíz.",
          "El implante se compone de tres partes fundamentales: el cuerpo del implante (que se osteointegra en el lecho óseo), el pilar transmucoso (la conexión que emerge a través de la encía) y la corona definitiva (confeccionada en zirconio monolítico multicapa o disilicato, imitando la translucidez del diente natural).",
        ],
        callout: {
          title: "Por qué es crucial no postergar la colocación",
          text: "Cuando falta una pieza dental, el hueso alveolar sufre un proceso de reabsorción progresiva por falta de estímulo masticatorio biomecánico, provocando el desplazamiento indeseado de los dientes contiguos y el colapso de los tejidos faciales.",
          type: "clinical",
        },
      },
      {
        heading: "Fases clínicas del tratamiento y protocolo de Carga Inmediata",
        paragraphs: [
          "Tradicionalmente, se requerían esperas de entre 3 y 6 meses sin dientes fijos para completar la cicatrización. Hoy en día, gracias a la planificación digital 3D y la estabilidad primaria que alcanzamos en Clínica Pilar Vara, podemos ofrecer la técnica de carga inmediata:",
        ],
        bullets: [
          "Diagnóstico tridimensional (CBCT): Planificación virtual exacta del ángulo, profundidad y densidad ósea para una cirugía guiada milimétrica.",
          "Intervención mínimamente invasiva: Colocación del implante con anestesia local indolora y aplicación de plasma rico en factores de crecimiento (PRGF / Endoret).",
          "Dientes provisionales fijos en el mismo día: Si el torque biomecánico supera los 35 Ncm, el paciente sale de la clínica con una corona estética provisional fija, sin huecos visibles ni incómodas prótesis removibles.",
          "Osteointegración y corona definitiva: Tras 8 a 12 semanas de unión íntima celular entre hueso y titanio, se atornilla la prótesis definitiva de máxima resistencia.",
        ],
      },
      {
        heading: "Factores de Crecimiento PRGF: Biotecnología en Oviedo",
        paragraphs: [
          "Uno de los pilares diferenciales en nuestra práctica quirúrgica es el uso de la tecnología PRGF (Plasma Rich in Growth Factors). A partir de una pequeña muestra de sangre del propio paciente extraída minutos antes de la intervención, centrifugamos las plaquetas para aislar proteínas bioactivas que estimulan la angiogénesis (creación de nuevos vasos sanguíneos) y la regeneración celular ósea acelerada.",
          "Esto reduce el dolor postoperatorio a niveles mínimos, elimina prácticamente el riesgo de infección y acorta los plazos de cicatrización a la mitad.",
        ],
        callout: {
          title: "Tasa de Éxito y Longevidad",
          text: "Con el cuidado adecuado, mantenimiento periodontal periódico y una correcta oclusión, los implantes dentales presentan una tasa de éxito superior al 98% a 15 años, constituyendo la solución médica más duradera de la odontología moderna.",
          type: "takeaway",
        },
      },
    ],
  },
  {
    slug: "ortopantomografia-digital-y-scanner-3d",
    title: "Ortopantomografía digital y Scanner 3D: Diagnóstico milimétrico",
    subtitle: "Cómo la tomografía computarizada CBCT y la ortopantomografía digital transforman la seguridad médica.",
    excerpt:
      "Disponer de un escáner 3D Cone Beam (CBCT) en clínica permite una reconstrucción tridimensional de maxilar y mandíbula con mínima radiación. Planificación de implantes sin tocar el nervio dentario y evaluación exacta de muelas del juicio.",
    category: "Tecnología Médica",
    publishDate: "05 de Enero, 2026",
    isoDate: "2026-01-05",
    readingTime: "5 min de lectura",
    coverImage: "/images/scanner-3d-cbct.webp",
    coverAlt: "Equipo de tomografía dental 3D CBCT y ortopantomografía digital en Clínica Pilar Vara",
    author: AUTHOR_DRA_PILAR,
    tags: ["Scanner 3D", "Radiología Digital", "CBCT", "Diagnóstico Preciso", "Tecnología Médica"],
    metaDescription:
      "Diagnóstico dental milimétrico con TAC 3D CBCT y ortopantomografía digital en Oviedo. Seguridad quirúrgica y mínima radiación en Clínica Pilar Vara.",
    sections: [
      {
        heading: "De la radiografía plana bidimensional a la visión volumétrica real",
        paragraphs: [
          "Durante más de un siglo, la odontología dependió de radiografías bidimensionales convencionales (periapicales y panorámicas analógicas). Aunque útiles como primera aproximación visual, presentaban distorsiones de magnificación, superposición de estructuras óseas y una limitación insalvable: la incapacidad de medir el grosor o ancho vestíbulo-lingual del hueso.",
          "La incorporación del escáner CBCT (Cone Beam Computed Tomography) en nuestras instalaciones de Oviedo ha supuesto un salto cualitativo equiparable al paso de la fotografía aérea básica a un mapa topográfico 3D de resolución micrométrica.",
        ],
        callout: {
          title: "Ventaja Médica: Seguridad del Nervio Dentario Inferior",
          text: "En la extracción de muelas del juicio impactadas o en la colocación de implantes mandibulares, visualizar el trayecto exacto del canal del nervio dentario inferior en tres dimensiones elimina el riesgo de parestesias o lesiones neurológicas.",
          type: "clinical",
        },
      },
      {
        heading: "Dosis de radiación ultra baja: Protocolo ALARA",
        paragraphs: [
          "Una de las dudas más frecuentes de nuestros pacientes es el nivel de exposición a rayos X. A diferencia de los TAC hospitalarios de haz en abanico diseñados para cuerpo entero, el haz cónico (Cone Beam) del escáner dental captura todo el volumen craneofacial en un único giro de 360 grados que dura apenas 14 segundos.",
          "Esto reduce la dosis de radiación recibida en más de un 85% en comparación con la tomografía médica convencional, alineándose con el principio bioético ALARA (As Low As Reasonably Achievable: tan baja como sea razonablemente posible).",
        ],
        bullets: [
          "Exploración rápida y cómoda de pie o sentado, sin sensación de claustrofobia ni tubos cerrados.",
          "Resolución submilimétrica de vóxeles (hasta 75 micras) capaz de detectar microfracturas radiculares invisibles a ojo clínico.",
          "Integración directa con el software de diseño CAD/CAM para confeccionar férulas quirúrgicas estereolitográficas.",
        ],
      },
      {
        heading: "Aplicaciones diagnósticas indispensables",
        paragraphs: [
          "El diagnóstico tridimensional no solo se emplea en cirugía de implantes. Es fundamental para:",
        ],
        bullets: [
          "Ortodoncia y caninos incluidos: Localización tridimensional milimétrica de dientes retenidos dentro del hueso palatino para traccionarlos con seguridad.",
          "Endodoncia compleja: Identificación de conductos radiculares accesorios, curvaturas anatómicas severas e infecciones periapicales tempranas.",
          "Patología de la ATM: Evaluación del cóndilo mandibular, desgastes articulares y asimetrías oclusales.",
        ],
        callout: {
          title: "Diagnóstico sin desplazamientos externos",
          text: "Poder realizar el escáner 3D y la ortopantomografía en la propia consulta durante la primera visita agiliza el diagnóstico en el acto, sin necesidad de que el paciente deba desplazarse a centros radiológicos externos.",
          type: "takeaway",
        },
      },
    ],
  },
  {
    slug: "salud-bucodental-en-el-embarazo",
    title: "Salud bucodental en el embarazo: Mitos, cuidados y prevención",
    subtitle: "Cómo los cambios hormonales influyen en las encías y cuál es el momento seguro para tratamientos.",
    excerpt:
      "Gingivitis del embarazo, mitos sobre la supuesta pérdida de calcio en los dientes del bebé y directrices sobre cuándo y cómo realizar tratamientos odontológicos seguros durante la gestación.",
    category: "Salud Bucal",
    publishDate: "02 de Enero, 2026",
    isoDate: "2026-01-02",
    readingTime: "6 min de lectura",
    coverImage: "/images/embarazo-salud-bucodental.webp",
    coverAlt: "Doctora Pilar Vara asesorando a mujer embarazada sobre salud bucodental y prevención",
    author: AUTHOR_DRA_PILAR,
    tags: ["Embarazo", "Gingivitis", "Prevención", "Maternidad", "Salud Infantil"],
    metaDescription:
      "Guía médica de salud bucodental en el embarazo por la Dra. Pilar Vara: desmintiendo el mito del calcio, control de encías y anestesia segura en Oviedo.",
    sections: [
      {
        heading: "Desmintiendo el gran mito popular: 'Cada hijo cuesta un diente'",
        paragraphs: [
          "Existe una arraigada creencia popular que afirma que durante la gestación el feto 'absorbe el calcio' de los dientes de la madre. Como médica, es fundamental recalcar con contundencia científica que esta afirmación es biológicamente falsa.",
          "El calcio dental se encuentra firmemente cristalizado en forma de hidroxiapatita en el esmalte y la dentina, y no se moviliza por demandas fetales (el bebé obtiene el calcio de la dieta materna y, de ser necesario, de las reservas óseas de la madre). Si una mujer experimenta deterioro dental durante el embarazo, las verdaderas causas residen en cambios en el pH salival por reflujo gástrico, modificaciones en los hábitos de alimentación y, muy especialmente, la inflamación gingival desatendida.",
        ],
        callout: {
          title: "Realidad Médica Fisiológica",
          text: "El aumento espectacular de estrógenos y progesterona durante el embarazo incrementa la permeabilidad vascular de las encías y altera la respuesta inmunitaria frente a la placa bacteriana, provocando una gingivitis del embarazo hasta en el 70% de las gestantes si no hay higiene profesional.",
          type: "clinical",
        },
      },
      {
        heading: "¿Cuándo es el momento idóneo para realizar tratamientos?",
        paragraphs: [
          "Mantener la boca sana durante el embarazo es esencial: existen múltiples estudios que correlacionan la periodontitis materna no controlada con un riesgo incrementado de parto prematuro y bajo peso al nacer debido a la liberación sistémica de prostaglandinas inflamatorias.",
        ],
        bullets: [
          "Primer Trimestre (semanas 1 a 12): Período de organogénesis fetal. Se evitan procedimientos no urgentes, focalizando en limpiezas profilácticas suaves e instrucciones de higiene para paliar los vómitos matutinos.",
          "Segundo Trimestre (semanas 13 a 28): Es el momento ideal y más seguro para realizar cualquier obturación, tratamiento de encías o profilaxis necesaria. La organogénesis ha concluido y la madre aún no experimenta el cansancio físico del tercer trimestre.",
          "Tercer Trimestre (semanas 29 al parto): Se evitan citas prolongadas en posición supina en el sillón dental para no comprimir la vena cava inferior.",
        ],
      },
      {
        heading: "Pautas de cuidado diario para la futura mamá",
        paragraphs: [
          "Si experimentas náuseas o vómitos frecuentes, un error común es cepillarse inmediatamente: el ácido estomacal desmineraliza transitoriamente el esmalte y el cepillado mecánico puede erosionarlo. Lo adecuado es enjuagarse con agua o un colutorio fluorado neutro y esperar 20 a 30 minutos antes del cepillado.",
          "El uso de hilo dental o cepillos interproximales diarios es indispensable para mantener limpias las papilas gingivales y prevenir el granuloma piogénico o 'épulis del embarazo', una tumoración benigna inflamatoria que suele remitir tras el parto si se controla la higiene.",
        ],
        callout: {
          title: "Consejo de la Dra. Pilar Vara",
          text: "Programa una revisión dental en cuanto confirmes tu embarazo. Cuidar tu boca es uno de los primeros actos de amor y protección biológica hacia la salud integral de tu futuro bebé.",
          type: "takeaway",
        },
      },
    ],
  },
];

export function getAllPosts(): BlogPost[] {
  return BLOG_POSTS;
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getRelatedPosts(currentSlug: string, limit = 2): BlogPost[] {
  const currentPost = getPostBySlug(currentSlug);
  if (!currentPost) return BLOG_POSTS.slice(0, limit);

  // Filter posts with matching category first, excluding current post
  const sameCategory = BLOG_POSTS.filter(
    (p) => p.slug !== currentSlug && p.category === currentPost.category
  );
  const otherPosts = BLOG_POSTS.filter(
    (p) => p.slug !== currentSlug && p.category !== currentPost.category
  );

  return [...sameCategory, ...otherPosts].slice(0, limit);
}

export function getCategories(): Array<BlogPost["category"] | "Todos"> {
  return ["Todos", "Salud Bucal", "Implantes", "Estética", "Tecnología Médica"];
}
