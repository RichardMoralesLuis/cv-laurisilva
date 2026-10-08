# Plan de producción y SEO — Laurisilva Clínica Veterinaria

_Fecha del análisis: 8 de octubre de 2026 · Rama con los cambios: `seo-produccion`_

## 1. Resumen

La web está bien construida (estática, rápida y con HTML semántico), pero **hoy no se puede publicar tal cual**. Hay cuatro bloqueantes:

| # | Bloqueante | Gravedad | Estado |
|---|-----------|----------|--------|
| 1 | Todo el SEO apuntaba a `laurisilva.com`, **un dominio que pertenece a otra empresa** ("Laurisilva \| A tu salud"). Canonical, sitemap, Open Graph y JSON-LD le decían a Google que la web oficial era la de ellos. | Crítica | ✅ Corregido en código. Falta **comprar dominio** |
| 2 | Next.js 16.1.1 tenía **2 vulnerabilidades críticas** (ejecución remota de código en el optimizador de imágenes) y 25 altas | Crítica | ✅ Actualizado a 16.4.0, 0 vulnerabilidades |
| 3 | El plan gratuito (Hobby) de Vercel **prohíbe el uso comercial**, y una clínica que anuncia sus servicios cuenta como comercial | Alta | ⏳ Decisión: Vercel Pro u otro hosting |
| 4 | Faltaban **Aviso Legal, Privacidad y Cookies**, obligatorios en España (LSSI-CE y RGPD). El pie de página tenía el texto sin enlace | Alta | ✅ Páginas creadas. Faltan **datos del titular** |

Además, **Laurisilva no aparece todavía en Google** para ninguna búsqueda. Para "veterinario exóticos Tenerife" salen Okapi (Guía de Isora), Exotia (Santa Úrsula), Exóticos Tenerife Veterinarios (Santa Cruz, 42+ reseñas), Que Fauna y Gara. La buena noticia es que es un nicho con poca competencia y alcanzable.

> **Expectativa realista:** nadie puede garantizar el puesto nº 1 en Google. Lo que sí se puede hacer es poner todas las condiciones. En búsquedas de nicho locales ("veterinario reptiles Tenerife") es realista entrar en el top 3 y en el mapa en **3 a 6 meses**, siempre que se hagan la ficha de Google, las reseñas y las páginas de contenido. Solo con la web técnica no basta.

---

## 2. Qué ya está hecho (rama `seo-produccion`)

### Seguridad y dependencias
- Next.js 16.1.1 → **16.4.0** y `eslint-config-next` 16.4.0. `pnpm audit`: **0 vulnerabilidades** (antes 53, 2 críticas).
- Overrides de pnpm para dependencias transitivas vulnerables (`browserslist`, `source-map-js`, `@babel/core`).
- Eliminado `framer-motion` (instalado pero sin usar).
- Cabeceras de seguridad (`nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) y sin `X-Powered-By`.

### Dominio y SEO técnico
- **URL del sitio centralizada** en `lib/site.ts`. Se configura con la variable `NEXT_PUBLIC_SITE_URL`. Si no está definida, en Vercel se usa automáticamente el dominio de producción del proyecto. Ya no hay ningún dominio escrito a mano.
- Canonical, `robots.txt`, `sitemap.xml`, Open Graph y JSON-LD salen de esa URL.
- Title orientado a exóticos: _"Veterinario de Exóticos en Tenerife (La Laguna) | Laurisilva"_ (60 caracteres).
- Meta description nueva (150 caracteres) con reptiles, aves, anfibios y peces.
- Eliminada la meta `keywords`, que Google ignora.
- `googleBot: max-image-preview:large` para que Google muestre las fotos en grande.
- Campo listo para la verificación de Search Console (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`).

### Datos estructurados (Schema.org)
- El JSON-LD ahora **se genera a partir de los datos** (`lib/seo/jsonld.ts`) y ya no se escribe a mano:
  - `WebSite` + `VeterinaryCare` en un `@graph` con `@id` estables.
  - **Los 15 servicios** en un `OfferCatalog` (antes había 6, escritos a mano).
  - Añadidos `logo`, fotos de las instalaciones, `hasMap`, `knowsAbout` (especialidades), `alternateName` y `priceRange: €€`.
- **Horario corregido.** El viernes ponía 10:00–18:00 en el schema y en la FAQ, pero 10:00–16:00 en la web. Ahora hay una sola fuente de verdad (`lib/data/contact.ts`) que alimenta Contacto, Footer, FAQ y schema. Google penaliza la confianza cuando el horario no coincide.

### Contenido
- **Nueva sección visible "Preguntas Frecuentes"** con 8 preguntas. El schema FAQPage existía pero sin contenido visible, lo que **incumple las directrices de Google** y puede costar una acción manual. Ahora el schema se genera desde la misma lista que se ve en pantalla.
- H1 con ubicación completa: "Laurisilva — Clínica Veterinaria en La Laguna, **Tenerife**".
- Textos `alt` descriptivos en la portada y el logo.

### Conversión
- El botón principal de la portada decía "Contactar por WhatsApp" pero llevaba a `#contacto`. Ahora **abre WhatsApp directamente** con el mensaje _"Hola, me gustaría pedir cita en Laurisilva."_ ya escrito. Lo mismo para el botón flotante y el de Contacto.
- Teléfonos en formato internacional (`tel:+34…`).

### Rendimiento y privacidad
- **El mapa de Google ya no se carga automáticamente.** Se muestra una tarjeta con la dirección y un botón "Ver mapa". Así se ahorra ~1 MB de JavaScript en la carga inicial y se evitan las cookies de Google sin consentimiento, de modo que **no hace falta banner de cookies**.
- **Imagen para compartir** (WhatsApp, Facebook, Google) en 1200×630 y 59 KB (`app/opengraph-image.jpg`). La anterior decía medir 1200×630, pero `Portada.jpeg` es una foto **vertical** de 936×2028 y se recortaba mal.
- **Favicon cuadrado.** El anterior era el logo apaisado con texto (1472×832), deformado e ilegible a 16 px. Google muestra el favicon junto al resultado de búsqueda. Añadidos también `apple-icon` y `manifest`.
- Eliminadas 5 imágenes duplicadas que no se usaban (~1 MB).

### Legal
- `/aviso-legal`, `/politica-privacidad` y `/politica-cookies`, enlazadas desde el pie y marcadas como `noindex`.
- Los datos del titular están en `lib/data/legal.ts`. **Mientras quede algún "PENDIENTE", las páginas muestran un aviso naranja.** Conviene que un asesor revise los textos.

### Resultado medido (Lighthouse móvil, build de producción en local)

| Categoría | Puntuación |
|-----------|-----------|
| SEO | **100** |
| Buenas prácticas | **100** |
| Accesibilidad | 96 |
| Rendimiento | 95 (LCP 3,0 s · CLS 0 · TBT 60 ms) |

---

## 3. Puesta en producción paso a paso

### 3.1 Dominio (decisión del cliente)
"Laurisilva" a secas está ocupado y además lo comparten clínicas de **medicina humana** (`laurisilva.com`, `clinicalaurisilva.com` en Las Palmas). El dominio **debe incluir "vet"/"veterinaria"** para diferenciarse. A fecha de hoy estos no tienen DNS (parecen libres, hay que confirmarlo en el registrador):

| Opción | Comentario |
|--------|-----------|
| **`laurisilvavet.es`** ⭐ | Corto, fácil de decir por teléfono. `.es` da confianza local en Google.es |
| `laurisilvavet.com` | Comprarlo también y redirigir al `.es` |
| `clinicaveterinarialaurisilva.es` | Muy descriptivo pero largo |
| `veterinarialaurisilva.es` | Alternativa intermedia |

Recomendación: **comprar `laurisilvavet.es` + `laurisilvavet.com`** (unos 20 €/año en total) y usar `www.laurisilvavet.es` como dominio principal. El registro debe quedar **a nombre de la clínica**, no del desarrollador.

### 3.2 Hosting (decisión)

| Opción | Coste | Pros | Contras |
|--------|-------|------|---------|
| **Vercel Pro** ⭐ | ~20 $/mes | Cero cambios, optimización de imágenes, previews, analítica sin cookies | Coste mensual |
| Cloudflare Workers (OpenNext) | Gratis | Uso comercial permitido, CDN excelente | Hay que adaptar el despliegue |
| Exportación estática (Netlify / Cloudflare Pages) | Gratis | La web ya es 100 % estática | Hay que pre-optimizar las imágenes a mano (sin `next/image`) |

### 3.3 Checklist de lanzamiento
1. [ ] Mergear la rama `seo-produccion` en `main`.
2. [ ] Completar `lib/data/legal.ts`: razón social, CIF, nº de colegiado, titulación y registro.
3. [ ] Comprar el dominio y añadirlo en Vercel → Settings → Domains (`www` principal y el dominio sin `www` redirigiendo a él).
4. [ ] Variable de entorno en Vercel: `NEXT_PUBLIC_SITE_URL=https://www.laurisilvavet.es` → volver a desplegar.
5. [ ] Comprobar: `https://www.laurisilvavet.es/robots.txt`, `/sitemap.xml` y que el canonical del HTML apunta al dominio nuevo.
6. [ ] Validar el schema en <https://search.google.com/test/rich-results> y <https://validator.schema.org>.
7. [ ] **Google Search Console**: verificar el dominio por DNS, enviar el sitemap y pedir la indexación de la home.
8. [ ] **Bing Webmaster Tools**: importar desde Search Console (también alimenta a ChatGPT y Copilot).
9. [ ] Probar cómo se ve el enlace compartido en WhatsApp y con <https://www.opengraph.xyz>.
10. [ ] Poner el enlace de la web en la bio de Instagram.

---

## 4. Google Business Profile: el factor nº 1

Para "veterinario cerca de mí" o "veterinario exóticos La Laguna", Google muestra primero **el mapa con 3 clínicas**, por encima de las webs. Ese bloque depende casi por completo de la ficha de Google Business Profile. **Es la acción con más impacto de todo este plan.**

1. Crear o reclamar la ficha en <https://business.google.com>, a nombre de la clínica.
2. **Categoría principal:** "Veterinario". **Secundarias:** "Servicio veterinario de emergencia" (solo si aplica), "Tienda de animales", "Servicio de cuidado de animales"… Elegir las que existan y sean ciertas.
3. **NAP idéntico al de la web:** nombre, dirección (Calle Sevilla 24, Finca España, 38250 La Laguna), teléfono 922 67 02 43 y el horario exacto. Revisar también el código postal: hay que confirmar que 38250 es correcto para Finca España.
4. Web: `https://www.laurisilvavet.es`. Botón de cita: WhatsApp.
5. **Servicios:** dar de alta los 15, con las mismas palabras que la web ("Medicina de reptiles", "Medicina de rapaces"…).
6. **Fotos:** las de las instalaciones y, sobre todo, **fotos reales con animales exóticos** (reptiles, loros, rapaces). Subir al menos una por semana durante los primeros meses.
7. Publicaciones semanales (consejos o casos) y respuestas a todas las reseñas.
8. Cuando esté verificada, poner su enlace en `contactInfo.mapsUrl` (`lib/data/contact.ts`) y añadirlo a `sameAs` en el schema.

### Reseñas
El competidor más fuerte tiene 42+ reseñas con 5 estrellas. **El objetivo es superar las 50 reseñas en 6 meses.**
- Generar un enlace corto de reseña desde la ficha y enviarlo por WhatsApp tras cada consulta.
- Poner un QR en el mostrador de recepción.
- Pedir que mencionen el animal ("traje a mi iguana…"), porque ayuda a posicionar por esas palabras. Pedirlo con naturalidad: Google prohíbe incentivar reseñas o redactarlas por el cliente.

---

## 5. Estrategia de contenido (fase 2, la que mueve el ranking)

Hoy la web es **una sola página**, y Google posiciona **páginas**, no secciones. Una página no puede quedar primera a la vez para "veterinario reptiles Tenerife", "veterinario loros Tenerife" y "veterinario cabras Tenerife". Hay que crear **páginas dedicadas**, una por intención de búsqueda:

| URL propuesta | Búsquedas objetivo |
|---------------|-------------------|
| `/veterinario-exoticos-tenerife` (página pilar) | veterinario exóticos Tenerife / La Laguna / Canarias |
| `/veterinario-reptiles-tenerife` | veterinario reptiles, tortugas, iguanas, camaleones, serpientes |
| `/veterinario-aves-tenerife` | veterinario aves, loros, cotorras, agapornis |
| `/veterinario-rapaces-cetreria` | veterinario rapaces, halcones, cetrería Canarias |
| `/veterinario-palomas-colombofilia` | veterinario palomas mensajeras, colombofilia Canarias |
| `/veterinario-canarios-canaricultura` | veterinario canarios, criadores |
| `/veterinario-peces-anfibios` | veterinario peces, koi, estanques, ajolotes |
| `/veterinario-conejos-roedores-tenerife` | veterinario conejos, cobayas, hurones (**solo si se atienden**: las marcas Oxbow y Bunny sugieren que sí) |
| `/veterinario-ganaderia-tenerife` | veterinario cabras, vacas, ovejas, cerdos Tenerife |
| `/nucleos-zoologicos-canarias` | núcleo zoológico, REGAC, legalización Canarias |
| `/veterinario-la-laguna` | veterinario La Laguna, perros y gatos |

Cada página debe tener **contenido real y propio** (600–1.000 palabras): qué especies se atienden, qué problemas son frecuentes, qué equipos se usan, fotos propias de casos, una FAQ específica, el equipo responsable y un botón de WhatsApp. **No sirven textos genéricos o de relleno**: Google los detecta y no los posiciona. El contenido técnico debe venir de los veterinarios, y nosotros lo estructuramos y optimizamos.

### Blog / guías (búsquedas "aleatorias")
El cliente quiere captar a la gente que busca dudas. Eso se consigue con artículos que respondan preguntas reales, por ejemplo:
- "¿Cada cuánto llevar una tortuga al veterinario?"
- "Mi iguana no come: causas y cuándo ir al veterinario"
- "Hibernación de tortugas en Canarias"
- "Síntomas de enfermedad en loros"
- "Qué necesita un núcleo zoológico en Canarias"

Con 1–2 artículos al mes, cada uno enlazando a su página de servicio, se acumula autoridad mes a mes.

### Mejoras de contenido en la home
- **Equipo:** ahora usa fotos de servicios como avatar (la de Pablo es la portada). Faltan **fotos reales, apellidos y nº de colegiado**. Es clave en salud (E-E-A-T: Google valora quién firma el contenido médico).
- **Portada:** es una foto vertical de un perro, y en escritorio se estira y pixela. Para una clínica de exóticos conviene una **foto horizontal (≥2400 px) con un animal exótico**.
- **Color de marca:** el teal `#4A9B8E` sobre blanco tiene un contraste de 3,3:1 (el mínimo recomendado es 4,5:1). Un tono algo más oscuro para textos y botones (p. ej. `#2F7A6E`) mejora la accesibilidad sin cambiar la identidad.

---

## 6. Autoridad local (enlaces y citaciones)

Google valora que otras webs mencionen a la clínica **con el mismo NAP** (nombre, dirección, teléfono).

**Directorios** (alta gratuita):
- Páginas Amarillas, Caninoteca, Cronoshare, Apple Maps (Business Connect), Bing Places, Facebook e Instagram (completar la dirección).
- Directorio del **Colegio de Veterinarios de Santa Cruz de Tenerife**.

**Enlaces de nicho** (aquí Laurisilva tiene ventaja por sus especialidades):
- Clubes colombófilos de Tenerife y la Federación Colombófila Canaria.
- Asociaciones de canaricultura y criadores.
- Clubes y asociaciones de cetrería.
- Asociaciones de herpetología y terrariofilia.
- Centros de recuperación de fauna y núcleos zoológicos con los que se colabore.
- Prensa local (El Día, Diario de Avisos) con alguna noticia de interés: "única clínica de La Laguna especializada en exóticos", un caso curioso…

---

## 7. Medición
- **Search Console:** impresiones, clics y posición por búsqueda. Es la métrica principal.
- **Ficha de Google:** llamadas, clics en "Cómo llegar" y en la web.
- **Analítica web:** Vercel Web Analytics (sin cookies, incluida en Pro). Si se prefiere GA4, hará falta banner de consentimiento.
- Revisión mensual: posición para 10–15 búsquedas clave y ajuste del contenido.

---

## 8. Lo que necesitamos del cliente

1. **Dominio:** cuál eligen (recomendado `laurisilvavet.es` + `.com`) y a nombre de quién se registra.
2. **Hosting:** Vercel Pro (~20 $/mes) o una alternativa gratuita.
3. **Datos legales:** razón social, CIF/NIF, registro mercantil (si es sociedad), nº de colegiado y titulación del director técnico.
4. **Google Business Profile:** si ya existe la ficha, el acceso; si no, crearla con su cuenta.
5. **Confirmar:** código postal de Finca España (38250), horario definitivo y si atienden urgencias.
6. **¿Atienden conejos, cobayas y hurones?** Es una de las búsquedas de exóticos más frecuentes.
7. **Fotos:** equipo con nombre completo, animales exóticos en consulta y una portada horizontal.
8. **Contenido técnico** para las páginas de especie: especies más atendidas, problemas frecuentes y casos reales.

## 9. Archivos clave

| Archivo | Para qué |
|---------|---------|
| `lib/site.ts` | URL, título y descripción del sitio |
| `lib/data/contact.ts` | Teléfonos, dirección, coordenadas y **horario** (fuente única) |
| `lib/data/faq.ts` | Preguntas frecuentes (visibles y schema) |
| `lib/data/legal.ts` | Datos del titular para las páginas legales |
| `lib/seo/jsonld.ts` | Generación del Schema.org |
| `.env.example` | Variables a configurar en Vercel |
