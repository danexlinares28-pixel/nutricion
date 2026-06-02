import { SupplementItem, TravelSurvivalTip } from "./types";

export const SUPPLEMENT_STACK: SupplementItem[] = [
  {
    id: "multi",
    name: "Multivitamínico Premium",
    dose: "2 cápsulas",
    purpose: "Vitaminas, Probióticos (Lactobacillus acidophilus) y Enzimas (Lactasa)",
    details: "Protege la flora, mejora la digestión y aporta micronutrientes básicos sin acidificar el estómago.",
    timeOfDay: "Desayuno",
  },
  {
    id: "biotina",
    name: "Biotina",
    dose: "1 cápsula (10,000 mcg)",
    purpose: "Salud capilar y fortalecimiento del cabello",
    details: "Suma fuerza con el tratamiento tópico de Minoxidil para frenar de raíz la caída capilar.",
    timeOfDay: "Desayuno",
  },
  {
    id: "omega3",
    name: "Omega 3 Ultra Concentrado",
    dose: "3 softgels (1200mg EPA + 850mg DHA totales)",
    purpose: "Controlar triglicéridos y proteger articulaciones",
    details: "Combate la inflamación celular y ayuda a bajar tus lípidos protegiendo el músculo.",
    timeOfDay: "Almuerzo",
  },
  {
    id: "d3k2",
    name: "Vitamina D3 + K2",
    dose: "1 softgel (5000 UI / 100mcg)",
    purpose: "Inmunidad, densidad ósea y absorción de calcio",
    details: "Protocolo de días IMPARES (Lun, Mié, Vie, Dom). Sumado al multi aporta 7000 UI.",
    timeOfDay: "Almuerzo",
    isOddDayOnly: true,
  },
  {
    id: "magnesio",
    name: "Glicinato de Magnesio",
    dose: "2 cápsulas (420 mg magnesio elemental)",
    purpose: "Relajación muscular, apagar cortisol y promover sueño profundo",
    details: "Tomar de noche. No genera efecto laxante y apaga el estrés ejecutivo de Pizza Hut.",
    timeOfDay: "Noche",
  }
];

export const NUTRI_DESAYUNOS = [
  {
    id: "des-1",
    title: "Opción Proteica Avena (Fija para días de entrenamiento)",
    items: [
      "3 huevos (2 enteros y 1 clara) revueltos con un chorrito mínimo de aceite de oliva (evitar excederte para la mucosa).",
      "1 taza de avena cocida en agua con canela en polvo (energía limpia de absorción lenta).",
      "1 papaya mediana picada (baja acidez, regenerador natural por la papaína)."
    ],
    tips: "Desayuno con excelente aporte calórico y de fácil absorción. La papaína ayuda a calmar la gastritis por la mañana."
  },
  {
    id: "des-2",
    title: "Opción Melón & Espinaca (Días de descanso/Cariño gástrico)",
    items: [
      "Tortilla francesa de 2 huevos enteros con espinacas cocidas (antiinflamatorias).",
      "1 taza de melón picado (alcalinizante natural de la mucosa estomacal).",
      "1 taza de leche de almendras o de avena tibia."
    ],
    tips: "La espinaca cocida protege las paredes gástricas y el melón combate el exceso de acidez matutina."
  },
  {
    id: "des-3",
    title: "Opción Camote & Huevos Pasados (Energía & Nutrición Capilar)",
    items: [
      "2 huevos pasados medianos (cocción suave, amigable con la secreción biliar).",
      "1 camote amarillo mediano sancochado (carbohidrato complejo antiinflamatorio).",
      "1 manzana rallada cocida con pizca de canela."
    ],
    tips: "El camote es un carbohidrato libre de gluten ideal para los triglicéridos, y la manzana cocida amortigua la acidez."
  },
  {
    id: "des-4",
    title: "Opción Pavo Premium & Omelette de Claras",
    items: [
      "Omelette de 3 claras de huevo y 1 yema doblado con 50g de pechuga de pavo baja en sodio picada.",
      "1 plátano de seda maduro en rodajas (muy bajo en acidez y rico en potasio muscular).",
      "Infusión de manzanilla tibia sin azúcar."
    ],
    tips: "Fórmula hiperproteica muy dócil para el estómago antes de un viaje regional de supervisión."
  },
  {
    id: "des-5",
    title: "Opción Puré de Zapallo & Huevo de Gallina",
    items: [
      "2 huevos revueltos acompañados de puré de zapallo clásico (sin leche, sazonado con sal marina).",
      "1 porción de papaya dulce con semillas de linaza molidas espolvoreadas (aporta omegas cardiosaludables).",
      "Taza de agua tibia de muña."
    ],
    tips: "El zapallo es el vegetal digestivo número uno para cicatrizar heridas de gastritis y calmar el reflujo."
  }
];

export const NUTRI_ALMUERZOS = [
  {
    id: "alm-1",
    days: "Lunes / Miércoles / Viernes",
    title: "Pollo a la Plancha & Camote Antiorégano",
    items: [
      "200g de pechuga de pollo a la plancha (sazonada con sal, pizca de comino y orégano seco).",
      "150g de camote al horno o sancochado (excelente aporte de fibra soluble).",
      "Ensalada cocida de vainitas, zanahoria y beterraga, aderezada con gotas de aceite de oliva (evitar limón)."
    ],
    tips: "Evita condimentos pesados. El orégano actúa como antiespasmódico natural para tu estómago."
  },
  {
    id: "alm-2",
    days: "Martes / Jueves / Sábado",
    title: "Pescado Blanco & Arroz de Fácil Digestión",
    items: [
      "200g de filete de pescado blanco (merluza, corvina o lenguado) a la plancha o al vapor.",
      "1 taza de arroz blanco bien cocido (muy fácil de digerir y suavizante estomacal).",
      "Puré de calabaza o zapallo cocido sin lácteos pesados."
    ],
    tips: "El pescado blanco tiene poquísima grasa, lo que acelera el vaciado estomacal y evita la acidez."
  },
  {
    id: "alm-3",
    days: "Domingo",
    title: "Lomo de Res Magro & Grasas Saludables",
    items: [
      "200g de bife o lomo de res magra a la plancha libre de grasa visible.",
      "1 papa sancochada grande pelada tierna.",
      "Ensalada de palta (aguacate) con hojas de lechuga (sin limón, aderezado con sal y oliva)."
    ],
    tips: "La palta aporta grasas monoinsaturadas brutales para bajar triglicéridos e ideales para la saciedad dominical."
  },
  {
    id: "alm-4",
    days: "Alternativa Premium",
    title: "Pavo a la Plancha con Vainitas al Vapor",
    items: [
      "200g de filete de pechuga de pavo a la plancha con pizca de comino y romero.",
      "150g de papa amarilla sancochada templada.",
      "Porción abundante de vainitas y calabacines al vapor con un chorrito de aceite de oliva virgen."
    ],
    tips: "El pavo es ultra magro y posee bajo contenido graso, protegiendo al músculo sin disparar triglicéridos."
  },
  {
    id: "alm-5",
    days: "Alternativa Marina",
    title: "Sudado de Pescado Norteño (Apto Gastritis)",
    items: [
      "Sudado de filete de lenguado o corvina preparado con caldo de pescado, cilantro y rodajitas de zanahoria (sin cebolla cruda ni ají).",
      "1 taza de arroz blanco o quinua bien cocida sumergida en el jugo.",
      "Yuca cocida tierna en porción moderada."
    ],
    tips: "Típico del norte peruano, pero adaptado sin condimentos irritantes. Sumamente reconfortante para la mucosa."
  }
];

export const NUTRI_SNACKS = [
  {
    id: "sna-1",
    title: "Snack de Manzana & Almendras",
    subtitle: "Control de ansiedad entre reuniones de supervisión antes del gimnasio",
    items: [
      "1 manzana cocida o al horno con canela molida por encima.",
      "1 puñado de almendras peladas (grasas cardiosaludables clave para triglicéridos)."
    ],
    benefits: "La manzana cocida libera pectina, un gel protector natural brutal que recubre tu mucosa gástrica contra el reflujo."
  },
  {
    id: "sna-2",
    title: "Snack de Plátano & Mantequilla de Almendra",
    subtitle: "Aporte energético dócil ideal pre-entreno",
    items: [
      "1 plátano de seda maduro mediano.",
      "1 cucharada pequeña de mantequilla de almendras natural sin azúcar añadido."
    ],
    benefits: "El plátano maduro tiene un efecto antiácido natural protector e ideal para dar energía al entrenamiento."
  },
  {
    id: "sna-3",
    title: "Snack de Melón Dulce & Linaza",
    subtitle: "Alcalinización exprés a media tarde",
    items: [
      "1.5 tazas de melón picado.",
      "1 cucharadita de semillas de linaza remojadas previamente."
    ],
    benefits: "El melón neutraliza los ácidos y los mucílagos de la linaza hidratan el esófago inflamado."
  },
  {
    id: "sna-4",
    title: "Snack de Galletas de Arroz & Pavo Magro",
    subtitle: "Proteína ligera portátil para aeropuertos",
    items: [
      "2 galletas de arroz inflado integral.",
      "2 rodajas de pechuga de pavo baja en sodio.",
      "Vaso de infusión tibia de manzanilla."
    ],
    benefits: "Opción muy fácil de comprar en viaje que te aporta proteína limpia protegiendo tu masa muscular."
  }
];

export const NUTRI_CENAS = [
  {
    id: "cen-1",
    title: "Opción Atún Portátil de Hotel",
    items: [
      "1 lata de atún al agua bien escurrida para quitar exceso de sodio.",
      "3 galletas de soda clásicas o 1 papa sancochada fría (fácil de conseguir en Piura/Pucallpa/Tumbes).",
      "1 taza de infusión de muña o manzanilla tibia."
    ],
    tips: "La muña peruana es un digestor natural que colabora a aminorar gases y el reflujo nocturno."
  },
  {
    id: "cen-2",
    title: "Opción Sopa Clara Caliente de Pollo",
    items: [
      "150g de filete de pollo deshilachado hervido.",
      "Sopa clara de verduras cocidas licuadas (zanahoria, zapallo, zucchini) con fideos cabello de ángel."
    ],
    tips: "Permite una digestión rápida antes de irse a dormir, evitando que el estómago produzca ácido en exceso de noche."
  },
  {
    id: "cen-3",
    title: "Opción Tortilla de Claras & Zucchini",
    items: [
      "Tortilla de 3 claras de huevo y espinaca cocida preparada con goteo mínimo de oliva.",
      "1 taza de puré de zapallo natural sin lácteos.",
      "Infusión de manzanilla tibia."
    ],
    tips: "Altamente reparadora en aminoácidos para tus músculos y sumamente suave para conciliar un sueño sin reflujo."
  },
  {
    id: "cen-4",
    title: "Opción Pescado Blanco en Papillote",
    items: [
      "150g de filete de pescado blanco horneado en papel aluminio con cilantro y zanahoria rallada.",
      "1 papa amarilla pequeña sancochada.",
      "Taza de infusión de orégano tibio."
    ],
    tips: "El papillote concentra el vapor húmedo haciendo la fibra del pescado sumamente fácil de digerir."
  }
];

export const PROHIBITED_FOODS = [
  {
    name: "Cítricos puros en ayunas",
    reason: "Limonadas muy ácidas o jugo de naranja puro dañan críticamente la mucosa desprotegida por la gastritis.",
    category: "Ácidos"
  },
  {
    name: "Ají y salsas procesadas",
    reason: "El ají (rocoto, ají amarillo) y las salsas comerciales (mayonesa, kétchup) inflaman el tracto digestivo de inmediato.",
    category: "Picantes/Procesados"
  },
  {
    name: "Café cargado de noche o en ayunas",
    reason: "La cafeína de noche estimula la secreción de ácido de golpe. Tómalo filtrado o expresso corto DESPUÉS de desayunar.",
    category: "Estimulantes"
  },
  {
    name: "Frituras profundas, grasas y ultraprocesados",
    reason: "Las frituras demoran el vaciado gástrico, fermentando el alimento y generando reflujo y dolor de esófago.",
    category: "Grasas Saturadas"
  },
  {
    name: "Aspirinas y medicamentos con Salicilatos",
    reason: "¡ALERGIA CRÍTICA! Destruyen la barrera protectora del estómago y causan reacciones alérgicas severas.",
    category: "Alergias médicas"
  }
];

export const TRAVEL_SURVIVAL_TIPS: TravelSurvivalTip[] = [
  {
    id: "tumbes-piura-ceviche",
    title: "Ceviche Norteño en Piura y Tumbes",
    cityContext: "Piura / Tumbes",
    hotelFriendly: false,
    recommendation: "Si vas a comer ceviche, pide que no tenga ají y que laven la cebolla dos veces bajo agua fría para eliminar los gases azufrados. Mejor aún, pide que te preparen un pescado sudado ligero con cilantro y sal (sin tomate ni cebolla en exceso).",
    prohibitedTriggers: "Ají limo pesado, cebolla cruda amarga, limón puro concentrado."
  },
  {
    id: "pucallpa-jungle",
    title: "Supervivencia en el Oriente de Pucallpa",
    cityContext: "Pucallpa",
    hotelFriendly: false,
    recommendation: "El plátano maduro (bellaco) asado o sancochado es genial para tu estómago. Consume 'Inguiri' (platano verde sancochado) como fuente de carbohidrato libre de gluten y baja acidez para reemplazar papas. Evita cecina frita con manteca de cerdo.",
    prohibitedTriggers: "Cecina con fritura profunda, tacacho con chicharrón, ají charapita."
  },
  {
    id: "hotel-room-hack",
    title: "Hacks de Habitación de Hotel",
    cityContext: "Viajes Constantes (Hoteles)",
    hotelFriendly: true,
    recommendation: "Ten siempre galletas de soda y manzanas en la habitación. Pide un hervidor de agua a recepción para prepararte té de manzanilla o muña antes de dormir. La muña inhibe suavemente el Helicobacter pylori y neutraliza gases.",
    prohibitedTriggers: "Snacks picantes o papitas procesadas del minibar nocturno."
  },
  {
    id: "fast-food-executive",
    title: "Supervisor de Pizza Hut en Ruta",
    cityContext: "Regiones en Perú",
    hotelFriendly: true,
    recommendation: "Como supervisor de restaurantes, estarás expuesto a frituras e ingredientes estimulantes. Para tus comidas principales en ruta, prioriza conseguir pechuga de pollo a la plancha de pollerías locales peruanas, descartando las papas fritas y pidiendo camote, arroz o ensalada cocida.",
    prohibitedTriggers: "Saborizantes artificiales densos, ajos licuados viejos, salsas de pollería."
  }
];
