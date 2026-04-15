export const PRODUCTS = [
  {
    id: "brk-001",
    name: "Kit Frenos Ceramicos GT",
    brand: "TorqueLab",
    category: "Frenos",
    price: 189990,
    oldPrice: 229990,
    badge: "Hot",
    image: "https://images.unsplash.com/photo-1486754735734-325b5831c3ad?auto=format&fit=crop&w=900&q=80",
    shortDescription: "Frenado preciso con menor desgaste para uso urbano y deportivo.",
    description:
      "Set completo de pastillas ceramicas de alta densidad con disipacion termica mejorada. Incluye sensores y herrajes de montaje para una instalacion rapida y segura."
  },
  {
    id: "sus-014",
    name: "Amortiguador Nitro Front",
    brand: "RoadPulse",
    category: "Suspension",
    price: 124500,
    oldPrice: 149900,
    badge: "Sale",
    image: "https://images.unsplash.com/photo-1613214150384-36b49ff34753?auto=format&fit=crop&w=900&q=80",
    shortDescription: "Control estable en curvas con respuesta progresiva.",
    description:
      "Amortiguador delantero con tecnologia de gas nitrurado para reducir fatiga del componente y mejorar el confort sin perder precision en maniobras exigentes."
  },
  {
    id: "eng-210",
    name: "Filtro Aire ProFlow",
    brand: "AeroDyn",
    category: "Motor",
    price: 34990,
    oldPrice: 42990,
    badge: "New",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80",
    shortDescription: "Mayor flujo de aire para mejor combustion y rendimiento.",
    description:
      "Filtro sintetico lavable de alto caudal, ideal para reducir restricciones en admision. Compatible con uso diario y condiciones de polvo moderado."
  },
  {
    id: "ele-052",
    name: "Bateria AGM StartX",
    brand: "VoltCore",
    category: "Electrico",
    price: 139990,
    oldPrice: 159990,
    badge: "Top",
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80",
    shortDescription: "Arranque confiable incluso en climas extremos.",
    description:
      "Bateria AGM sellada con alta reserva de energia para vehiculos con alta demanda electrica. Diseno libre de mantenimiento y menor autodescarga."
  },
  {
    id: "trl-320",
    name: "Neumatico AllGrip R17",
    brand: "GripForge",
    category: "Neumaticos",
    price: 99990,
    oldPrice: 117990,
    badge: "Sale",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80",
    shortDescription: "Traccion superior para ciudad y ruta.",
    description:
      "Compuesto de caucho multizona con drenaje rapido de agua para reducir aquaplaning. Perfil pensado para desgaste uniforme y bajo ruido de rodadura."
  },
  {
    id: "coo-099",
    name: "Radiador AluCore X",
    brand: "ThermEdge",
    category: "Refrigeracion",
    price: 174900,
    oldPrice: 194900,
    badge: "New",
    image: "https://images.unsplash.com/photo-1521207418485-99c705420785?auto=format&fit=crop&w=900&q=80",
    shortDescription: "Gestion termica robusta para motores exigentes.",
    description:
      "Radiador de aluminio de alto intercambio termico con soldadura reforzada. Disenado para estabilidad de temperatura en trafico intenso o viajes prolongados."
  }
];

export function getProductById(productId) {
  return PRODUCTS.find((product) => product.id === productId);
}
