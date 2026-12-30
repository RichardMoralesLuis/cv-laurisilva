import { Article } from "@/types"

export const articles: Article[] = [
  {
    slug: "mi-iguana-no-come",
    title: "Mi iguana no come: causas y cuándo ir al veterinario",
    description:
      "Temperatura, luz UVB, estrés o enfermedad: qué puedes revisar en casa si tu iguana no come y qué señales indican que debe verla un veterinario.",
    published: "2026-12-30",
    intro:
      "Que una iguana coma menos un día puntual no siempre es grave. Pero la falta de apetito es una de las primeras señales de que algo falla, en su terrario o en su salud.",
    sections: [
      {
        heading: "Qué puedes revisar en casa",
        items: [
          "Temperatura: si no puede calentarse bien, no digiere. Mídela con un termómetro, no a ojo.",
          "Luz UVB: las lámparas pierden eficacia aunque sigan encendidas. Comprueba cuándo la cambiaste.",
          "Cambios recientes: una mudanza, otro animal o un terrario nuevo pueden estresarla.",
          "Dieta: las iguanas son herbívoras y necesitan sobre todo hojas verdes variadas.",
        ],
      },
      {
        heading: "Cuándo pedir cita pronto",
        items: [
          "Lleva varios días sin comer o está perdiendo peso",
          "Tiembla, está débil o le cuesta moverse",
          "Tiene hinchadas la mandíbula o las patas",
          "No hace heces o tiene el vientre hinchado",
          "Es una hembra adulta que escarba o está inquieta: podría tener huevos retenidos",
        ],
      },
      {
        heading: "Qué no debes hacer",
        paragraphs: [
          "No la obligues a comer ni le des suplementos o medicamentos por tu cuenta. Si está débil o fría, forzarla puede empeorar la situación.",
        ],
      },
    ],
    specialty: "veterinario-reptiles-tenerife",
  },
  {
    slug: "como-saber-si-mi-loro-esta-enfermo",
    title: "Cómo saber si mi loro está enfermo",
    description:
      "Los loros ocultan los síntomas. Aprende a reconocer las señales de alarma en su postura, sus heces y su respiración, y qué hacer antes de la consulta.",
    published: "2026-12-30",
    intro:
      "En la naturaleza, un ave que parece débil llama la atención de los depredadores. Por eso los loros disimulan, y los cambios pequeños importan.",
    sections: [
      {
        heading: "Señales que conviene vigilar",
        items: [
          "Pasa mucho tiempo embolado o dormido durante el día",
          "Come menos o tira la comida sin tragarla",
          "Sus heces cambian de color, cantidad o consistencia",
          "Está más callado, irritable o apático",
          "Se arranca plumas o su plumaje pierde calidad",
        ],
      },
      {
        heading: "Señales urgentes",
        items: [
          "Respira con el pico abierto o mueve la cola con cada respiración",
          "Está en el suelo de la jaula o no se sostiene en la percha",
          "Sangra, convulsiona o ha sufrido un golpe",
        ],
        paragraphs: ["En estos casos, llama de inmediato a un veterinario."],
      },
      {
        heading: "Un hábito sencillo que ayuda mucho",
        paragraphs: [
          "Pesa a tu loro una vez por semana, a la misma hora, con una báscula de cocina. Las plumas esconden la delgadez, y el peso avisa antes que la vista.",
        ],
      },
      {
        heading: "Mientras llega la consulta",
        paragraphs: [
          "Mantenlo en un lugar tranquilo, cálido y sin corrientes. No le des medicamentos para personas ni restos de tratamientos anteriores.",
        ],
      },
    ],
    specialty: "veterinario-aves-tenerife",
  },
  {
    slug: "mi-conejo-no-come",
    title: "Mi conejo no come ni hace caca: por qué es urgente",
    description:
      "Un conejo que deja de comer y de hacer heces puede sufrir una parada digestiva. Qué señales observar y por qué no debes esperar al día siguiente.",
    published: "2026-12-30",
    intro:
      "El aparato digestivo del conejo necesita estar siempre en movimiento. Si deja de comer durante horas, puede pararse, y eso pone en riesgo su vida.",
    sections: [
      {
        heading: "Señales de alerta",
        items: [
          "Rechaza su comida favorita",
          "Hace heces pequeñas, pocas o ninguna",
          "Está encogido, quieto o rechina los dientes",
          "Tiene el vientre duro o hinchado",
        ],
      },
      {
        heading: "Por qué puede ocurrir",
        items: [
          "Dolor, muy a menudo por problemas en los dientes",
          "Poco heno y demasiado pienso o golosinas",
          "Estrés, calor o cambios bruscos",
          "Otra enfermedad que le quita el apetito",
        ],
      },
      {
        heading: "Qué hacer",
        paragraphs: [
          "Llama al veterinario cuanto antes, sin esperar a ver si mejora mañana. Mientras tanto, déjale heno y agua a mano. No le des medicamentos ni lo alimentes a la fuerza sin indicación: si hay una obstrucción, puede ser peligroso.",
        ],
      },
    ],
    specialty: "veterinario-conejos-roedores-tenerife",
  },
]

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug)
}
