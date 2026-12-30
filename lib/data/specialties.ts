import { Specialty } from "@/types"

export const specialties: Specialty[] = [
  {
    slug: "veterinario-exoticos-tenerife",
    name: "Animales exóticos",
    title: "Veterinario de animales exóticos en Tenerife",
    description:
      "Clínica veterinaria de animales exóticos en La Laguna, Tenerife: reptiles, aves, conejos, peces, anfibios e invertebrados. Consulta y cirugía con cita previa.",
    heading: "Veterinario de animales exóticos en Tenerife",
    intro:
      "Un loro, una iguana o un conejo no son perros pequeños: enferman, disimulan el dolor y responden a los tratamientos de otra manera. En Laurisilva tenemos una consulta específica para exóticos y un equipo formado para atenderlos.",
    image: "/images/servicios/exoticos.jpeg",
    imageAlt: "Michael Morales, veterinario de exóticos de Laurisilva, con un loro en el hombro",
    sections: [
      {
        heading: "Qué animales atendemos",
        items: [
          "Reptiles: tortugas, iguanas, camaleones, geckos, dragones barbudos y serpientes",
          "Aves: loros, cotorras, agapornis, canarios, palomas, gallinas y rapaces",
          "Pequeños mamíferos: conejos, cobayas, hurones, hámsters, chinchillas y erizos",
          "Peces de acuario y estanque, anfibios e invertebrados",
          "Fauna silvestre y animales de núcleos zoológicos",
        ],
      },
      {
        heading: "Cómo es una consulta de exóticos",
        paragraphs: [
          "Buena parte de los problemas de estos animales tiene que ver con cómo viven: la temperatura, la luz, la humedad o la dieta. Por eso, además de explorar al animal, dedicamos tiempo a preguntarte por su instalación y su alimentación.",
          "Si hacen falta pruebas, contamos en la propia clínica con laboratorio, radiografía digital, ecografía y quirófano con anestesia inhalatoria. También ofrecemos hospitalización diurna para animales exóticos.",
        ],
      },
      {
        heading: "Quién atenderá a tu animal",
        paragraphs: [
          "El área de exóticos la dirige Michael Morales Luis, con Máster Básico y Avanzado en Medicina y Cirugía de Animales Exóticos y miembro del grupo de exóticos de AVEPA (GMCAE).",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cómo llevo a mi animal exótico a la clínica?",
        answer:
          "En un transportín o caja ventilada, segura y a una temperatura adecuada para su especie, evitando ruidos y corrientes. Si puedes, trae fotos de su instalación y de lo que come: nos ayudan mucho.",
      },
      {
        question: "¿Cada cuánto conviene revisar a un animal exótico?",
        answer:
          "Recomendamos una revisión al adquirirlo y después revisiones periódicas, normalmente una vez al año. Muchos exóticos ocultan los síntomas hasta que la enfermedad está avanzada.",
      },
    ],
    related: ["veterinario-reptiles-tenerife", "veterinario-aves-tenerife", "veterinario-conejos-roedores-tenerife", "veterinario-peces-anfibios-tenerife"],
  },
  {
    slug: "veterinario-reptiles-tenerife",
    name: "Reptiles",
    title: "Veterinario de reptiles y tortugas en Tenerife",
    description:
      "Veterinario de tortugas, iguanas, camaleones, geckos y serpientes en La Laguna, Tenerife. Revisión, diagnóstico y cirugía de reptiles con cita previa.",
    heading: "Veterinario de reptiles en Tenerife",
    intro:
      "Atendemos tortugas de tierra y de agua, iguanas, camaleones, geckos, dragones barbudos y serpientes, desde la primera revisión hasta la cirugía.",
    image: "/images/servicios/criaderos.jpeg",
    imageAlt: "Dragón barbudo sobre el caparazón de una tortuga de tierra",
    sections: [
      {
        heading: "Problemas frecuentes en reptiles",
        items: [
          "Enfermedad metabólica ósea, relacionada con la falta de calcio o de luz UVB",
          "Problemas respiratorios, a menudo ligados a una temperatura incorrecta",
          "Parásitos internos y externos",
          "Retención de huevos",
          "Mudas incompletas, heridas, quemaduras y lesiones del caparazón",
        ],
      },
      {
        heading: "Señales para pedir cita",
        items: [
          "Deja de comer fuera de lo que es normal en su especie o época",
          "Respira con la boca abierta, hace ruidos o tiene mucosidad",
          "Tiene los ojos hinchados o cerrados",
          "Está débil, tiembla o tiene el caparazón o la mandíbula blandos",
          "Pierde peso o cambia el aspecto de sus heces",
        ],
      },
      {
        heading: "Qué revisamos",
        paragraphs: [
          "Exploramos al animal, lo pesamos y repasamos contigo su terrario: temperatura, iluminación UVB, humedad y dieta. Según el caso, podemos hacer análisis de heces o de sangre, radiografías y ecografía.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué debo llevar a la primera consulta de mi reptil?",
        answer:
          "Fotos del terrario, el modelo de la lámpara UVB y la fecha en que la cambiaste, las temperaturas que mides y una lista de lo que come. Si puedes, trae también una muestra reciente de heces.",
      },
      {
        question: "¿Es normal que mi tortuga deje de comer en invierno?",
        answer:
          "Puede serlo en especies que hibernan, pero también puede ser un signo de enfermedad. Conviene consultarlo, sobre todo antes de permitir que hiberne.",
      },
    ],
    related: ["veterinario-exoticos-tenerife", "veterinario-peces-anfibios-tenerife", "nucleos-zoologicos-canarias"],
  },
  {
    slug: "veterinario-aves-tenerife",
    name: "Aves y loros",
    title: "Veterinario de aves y loros en Tenerife",
    description:
      "Veterinario de loros, cotorras, agapornis, ninfas y otras aves en La Laguna, Tenerife. Revisiones, diagnóstico y cirugía de aves con cita previa.",
    heading: "Veterinario de aves y loros en Tenerife",
    intro:
      "Las aves esconden sus síntomas por instinto. Cuando un loro parece enfermo, muchas veces lleva días o semanas estándolo. Conocer a tu ave cuando está sana nos ayuda a detectar antes cualquier cambio.",
    image: "/images/servicios/laboratorio.jpeg",
    imageAlt: "Veterinario de Laurisilva atendiendo a un loro con anestesia inhalatoria",
    sections: [
      {
        heading: "Qué aves atendemos",
        paragraphs: [
          "Loros, guacamayos, cacatúas, yacos, cotorras, ninfas, agapornis y periquitos, además de canarios, palomas, gallinas y aves rapaces.",
        ],
      },
      {
        heading: "Problemas frecuentes",
        items: [
          "Desequilibrios de la dieta, sobre todo cuando comen solo semillas",
          "Picaje y otros problemas de plumaje y comportamiento",
          "Enfermedades respiratorias e infecciosas",
          "Retención de huevos",
          "Traumatismos y fracturas",
        ],
      },
      {
        heading: "Señales de alarma",
        items: [
          "Está embolada, dormida durante el día o en el suelo de la jaula",
          "Mueve la cola al respirar o respira con el pico abierto",
          "Come menos, vomita o cambia el aspecto de sus heces",
          "Deja de vocalizar o cambia de carácter",
        ],
        paragraphs: ["Si notas alguna de ellas, llámanos cuanto antes: en aves, unas horas pueden ser importantes."],
      },
    ],
    faqs: [
      {
        question: "¿Cómo traslado a mi loro sin que se estrese?",
        answer:
          "En un transportín pequeño, tapado parcialmente con una tela ligera y a una temperatura agradable. Procura no limpiar antes el fondo de la jaula: ver las heces recientes nos da información.",
      },
      {
        question: "¿Hacen sexado o analíticas a aves?",
        answer: "Consúltanos por teléfono o WhatsApp indicando la especie y te diremos qué pruebas convienen y cómo prepararla.",
      },
    ],
    related: ["veterinario-rapaces-cetreria", "veterinario-canarios-canaricultura", "veterinario-palomas-colombofilia"],
  },
  {
    slug: "veterinario-conejos-roedores-tenerife",
    name: "Conejos y pequeños mamíferos",
    title: "Veterinario de conejos y roedores en Tenerife",
    description:
      "Veterinario de conejos, cobayas, hurones, hámsters y chinchillas en La Laguna, Tenerife. Vacunas, dientes, digestivo y cirugía con cita previa.",
    heading: "Veterinario de conejos, cobayas y hurones en Tenerife",
    intro:
      "Conejos, cobayas, hurones, hámsters, chinchillas y erizos necesitan un manejo, una dieta y una anestesia pensados para ellos.",
    image: "/images/servicios/conejos.jpeg",
    imageAlt: "Conejo gris y blanco de pelo largo",
    sections: [
      {
        heading: "Qué hacemos en consulta",
        items: [
          "Revisión general y dental",
          "Plan de vacunación del conejo y del hurón",
          "Consejo sobre alimentación y alojamiento",
          "Esterilización y otras cirugías",
          "Análisis, radiografía y ecografía",
        ],
      },
      {
        heading: "Problemas frecuentes",
        items: [
          "Crecimiento excesivo de los dientes",
          "Parada digestiva en conejos, cobayas y chinchillas",
          "Problemas respiratorios",
          "Parásitos y problemas de piel",
          "Tumores y problemas reproductivos",
        ],
      },
      {
        heading: "Si deja de comer, no esperes",
        paragraphs: [
          "Un conejo o una cobaya que lleva horas sin comer ni hacer heces puede estar grave. Llámanos cuanto antes para que te indiquemos qué hacer.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Hay que vacunar a un conejo que vive en casa?",
        answer:
          "Sí, lo recomendamos. La mixomatosis y la enfermedad hemorrágica son graves y pueden llegar a casa a través de insectos u objetos contaminados. Te propondremos un calendario adecuado.",
      },
      {
        question: "¿Hay que dejar en ayunas a un conejo antes de la consulta?",
        answer: "No. Los conejos y las cobayas no deben pasar horas sin comer. Trae algo de su heno y su comida habitual.",
      },
    ],
    related: ["veterinario-exoticos-tenerife", "veterinario-perros-gatos-la-laguna"],
  },
  {
    slug: "veterinario-peces-anfibios-tenerife",
    name: "Peces y anfibios",
    title: "Veterinario de peces y anfibios en Tenerife",
    description:
      "Veterinario de peces de acuario y estanque, kois, ranas y ajolotes en Tenerife. Diagnóstico y tratamiento de peces y anfibios en La Laguna.",
    heading: "Veterinario de peces y anfibios en Tenerife",
    intro:
      "Los peces y los anfibios también van al veterinario. Atendemos peces de acuario y de estanque, ranas, sapos y ajolotes.",
    image: "/images/servicios/anfibios.jpeg",
    imageAlt: "Rana cornuda durante una revisión en la clínica",
    sections: [
      {
        heading: "Empezamos por el agua",
        paragraphs: [
          "En estas especies, el agua y la instalación son la primera pista. Repasamos la temperatura, la filtración, los parámetros del agua, la población y los últimos animales o plantas que has introducido.",
        ],
      },
      {
        heading: "Cuándo consultarnos",
        items: [
          "Manchas, úlceras, algodón o heridas en la piel o las aletas",
          "Peces que boquean, nadan de lado o se frotan contra los objetos",
          "Varias bajas en pocos días",
          "Anfibios que no comen, se hinchan o cambian de color o de piel",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Tengo que llevar el pez a la clínica?",
        answer:
          "Depende del caso. Escríbenos primero por WhatsApp con fotos o un vídeo y los datos del acuario o estanque, y te diremos si conviene traerlo, traer una muestra de agua o valorar una visita a domicilio.",
      },
      {
        question: "¿Puedo echar un medicamento al acuario por mi cuenta?",
        answer:
          "Mejor no sin un diagnóstico. Algunos productos dañan el filtro biológico o son tóxicos para ciertas especies, y pueden empeorar el problema.",
      },
    ],
    related: ["veterinario-exoticos-tenerife", "veterinario-reptiles-tenerife"],
  },
  {
    slug: "veterinario-rapaces-cetreria",
    name: "Rapaces y cetrería",
    title: "Veterinario de rapaces y cetrería en Canarias",
    description:
      "Veterinario de halcones, águilas, búhos y otras rapaces en Tenerife. Gestión sanitaria y medicina para cetreros y centros con aves de presa.",
    heading: "Veterinario de rapaces y cetrería",
    intro:
      "Atendemos halcones, águilas, azores, búhos y otras aves de presa, tanto de cetreros particulares como de centros y exhibiciones.",
    image: "/images/servicios/cetreria.jpeg",
    imageAlt: "Halcón de plumaje blanco y gris de perfil",
    sections: [
      {
        heading: "Cómo te ayudamos",
        items: [
          "Revisiones periódicas y al inicio de la temporada",
          "Control de parásitos y análisis de heces",
          "Tratamiento de lesiones en las patas (pododermatitis o «clavos»)",
          "Problemas respiratorios y digestivos",
          "Radiografía, traumatología y cirugía",
        ],
      },
      {
        heading: "Prevención",
        paragraphs: [
          "En una rapaz de vuelo, el peso, la condición muscular y el estado de las patas dicen mucho. Llevar un registro y revisarlo juntos permite actuar antes de que haya un problema serio.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Atienden a varias aves de una misma instalación?",
        answer: "Sí. Podemos organizar la revisión de varias aves y valorar una visita a la instalación. Llámanos para concretarlo.",
      },
    ],
    related: ["veterinario-aves-tenerife", "nucleos-zoologicos-canarias"],
  },
  {
    slug: "veterinario-palomas-colombofilia",
    name: "Palomas y colombofilia",
    title: "Veterinario de palomas mensajeras en Tenerife",
    description:
      "Veterinario para palomares y palomas mensajeras en Tenerife. Prevención, diagnóstico y control sanitario para colombófilos de Canarias.",
    heading: "Veterinario de palomas y colombofilia",
    intro:
      "Una paloma enferma puede afectar a todo el palomar. Ayudamos a los colombófilos a prevenir, a diagnosticar y a llegar a la temporada con las palomas en buenas condiciones.",
    image: "/images/servicios/columbofilia.jpeg",
    imageAlt: "Paloma mensajera en un palomar de Tenerife",
    sections: [
      {
        heading: "Servicios para el palomar",
        items: [
          "Programas sanitarios y de vacunación",
          "Análisis de heces y control de parásitos",
          "Diagnóstico de problemas respiratorios y digestivos",
          "Revisión antes de la cría y de los concursos",
          "Consejo sobre higiene, ventilación y alimentación",
        ],
      },
      {
        heading: "Tratar con diagnóstico",
        paragraphs: [
          "Los tratamientos «por si acaso» pueden ocultar el problema y favorecer resistencias. Con una muestra de heces o la revisión de algunas palomas podemos decidir qué hace falta y qué no.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Pueden visitar mi palomar?",
        answer: "Ofrecemos servicio a domicilio. Llámanos o escríbenos para consultar las condiciones y la disponibilidad en tu zona.",
      },
    ],
    related: ["veterinario-canarios-canaricultura", "veterinario-aves-tenerife"],
  },
  {
    slug: "veterinario-canarios-canaricultura",
    name: "Canarios y canaricultura",
    title: "Veterinario de canarios en Tenerife",
    description:
      "Veterinario de canarios y otras aves paseriformes en Tenerife. Atención a criadores y particulares: cría, parásitos y problemas respiratorios.",
    heading: "Veterinario de canarios y canaricultura",
    intro: "Atendemos canarios, jilgueros, diamantes y otras aves pequeñas, tanto de compañía como de criadores.",
    image: "/images/servicios/canaricultura.jpeg",
    imageAlt: "Pájaros diamante en una pajarera",
    sections: [
      {
        heading: "Qué podemos hacer por tus aves",
        items: [
          "Revisión antes de la época de cría",
          "Control de ácaros y otros parásitos",
          "Problemas respiratorios, de muda y de canto",
          "Estudio de bajas o de problemas de fertilidad en el criadero",
          "Consejo sobre alimentación y manejo",
        ],
      },
      {
        heading: "Si tienes un criadero",
        paragraphs: [
          "Cuando enferman varias aves, conviene separar a las afectadas y consultar pronto. Una muestra de heces y los datos de la instalación nos permiten orientar el caso desde el primer día.",
        ],
      },
    ],
    faqs: [
      {
        question: "Mi canario ha dejado de cantar, ¿está enfermo?",
        answer:
          "No siempre: durante la muda es habitual que canten menos. Pero si además está embolado, respira con ruido, come menos o adelgaza, conviene que lo revisemos.",
      },
    ],
    related: ["veterinario-aves-tenerife", "veterinario-palomas-colombofilia"],
  },
  {
    slug: "veterinario-ganaderia-tenerife",
    name: "Ganadería y grandes animales",
    title: "Veterinario de ganado y cabras en Tenerife",
    description:
      "Veterinario de cabras, ovejas, vacas, cerdos, aves de corral y abejas en Tenerife. Para ganaderías y pequeños propietarios, también a domicilio.",
    heading: "Veterinario de ganadería en Tenerife",
    intro:
      "Trabajamos con cabras, ovejas, vacas, cerdos y aves de corral, tanto en ganaderías como con familias que tienen unos pocos animales.",
    image: "/images/servicios/domicilios.jpeg",
    imageAlt: "Cabra joven atendida en una visita veterinaria a domicilio en Tenerife",
    sections: [
      {
        heading: "Servicios",
        items: [
          "Medicina preventiva: programas de vacunación y desparasitación",
          "Diagnóstico y tratamiento de animales enfermos",
          "Cirugía",
          "Consejo sobre nutrición y manejo",
          "Creación y tramitación de REGAC",
        ],
      },
      {
        heading: "Abejas y apicultura",
        paragraphs: [
          "También ofrecemos medicina apícola: asesoramiento técnico y sanitario para colmenas, y prevención y control de enfermedades.",
        ],
      },
      {
        heading: "Cabras y gallinas en casa",
        paragraphs: [
          "Si tienes una cabra, un cerdo vietnamita o unas gallinas como parte de la familia, también los atendemos. Te orientamos sobre su alimentación, sus cuidados y los trámites que necesitas.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Se desplazan a la finca?",
        answer: "Sí, ofrecemos servicio a domicilio. Llámanos para consultar las condiciones y la disponibilidad según la zona.",
      },
    ],
    related: ["nucleos-zoologicos-canarias", "veterinario-aves-tenerife"],
  },
  {
    slug: "nucleos-zoologicos-canarias",
    name: "Núcleos zoológicos y criaderos",
    title: "Núcleos zoológicos y criaderos en Canarias",
    description:
      "Asesoramiento veterinario, redacción y legalización de núcleos zoológicos en Canarias, tramitación de REGAC y programas sanitarios para criaderos.",
    heading: "Gestión de núcleos zoológicos en Canarias",
    intro:
      "Te acompañamos en la parte veterinaria de crear, legalizar y mantener un núcleo zoológico, un centro de cría o una instalación con animales.",
    image: "/images/servicios/fauna-salvaje.jpeg",
    imageAlt: "Erizo anestesiado y búho atendidos por el equipo veterinario",
    sections: [
      {
        heading: "En qué te ayudamos",
        items: [
          "Asesoramiento previo sobre la instalación",
          "Redacción de la documentación y programas sanitarios",
          "Legalización de núcleos zoológicos",
          "Creación y tramitación de REGAC",
          "Seguimiento veterinario del centro",
        ],
      },
      {
        heading: "Cómo trabajamos",
        paragraphs: [
          "Cada caso depende de las especies, la actividad y el municipio. Empezamos con una conversación para saber qué tienes y qué quieres hacer, y te decimos qué pasos hacen falta antes de que inviertas en obras o animales.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué información necesitan para orientarme?",
        answer: "Las especies y el número aproximado de animales, la actividad (cría, residencia, exhibición…), la ubicación y, si las tienes, fotos o planos de la instalación.",
      },
    ],
    related: ["veterinario-ganaderia-tenerife", "veterinario-rapaces-cetreria", "veterinario-reptiles-tenerife"],
  },
  {
    slug: "veterinario-perros-gatos-la-laguna",
    name: "Perros y gatos",
    title: "Veterinario de perros y gatos en La Laguna",
    description:
      "Clínica veterinaria para perros y gatos en La Laguna, Finca España. Medicina preventiva, cirugía, laboratorio, radiografía y ecografía con cita previa.",
    heading: "Veterinario de perros y gatos en La Laguna",
    intro:
      "Cuidamos de tu perro o tu gato desde su primera vacuna hasta la vejez, con laboratorio, diagnóstico por imagen y quirófano en la propia clínica.",
    image: "/images/servicios/perro-gato.jpeg",
    imageAlt: "Raquel Navarro, veterinaria de Laurisilva, con un gato en brazos",
    sections: [
      {
        heading: "Servicios",
        items: [
          "Vacunación, desparasitación y revisiones",
          "Medicina interna",
          "Esterilización y cirugía de tejidos blandos",
          "Consultas de traumatología y oftalmología",
          "Análisis, radiografía digital y ecografía",
          "Visitas a domicilio",
        ],
      },
      {
        heading: "Quién atenderá a tu mascota",
        paragraphs: [
          "Raquel Navarro Cantó es la responsable del área de perros y gatos. Tiene un posgrado en Cirugía Básica Veterinaria por la Universidad de Barcelona y una amplia experiencia en cirugía, anestesia y control del dolor.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Necesito cita previa?",
        answer: "Trabajamos principalmente con cita previa, para dedicar a cada animal el tiempo que necesita. Si es urgente, llámanos antes de venir.",
      },
    ],
    related: ["veterinario-exoticos-tenerife", "veterinario-conejos-roedores-tenerife"],
  },
]

export function getSpecialty(slug: string): Specialty | undefined {
  return specialties.find((specialty) => specialty.slug === slug)
}
