// URL pública del sitio. Se usa para canonical, sitemap, robots, Open Graph y JSON-LD.
// Orden: NEXT_PUBLIC_SITE_URL (dominio propio) → dominio de producción de Vercel → localhost.
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return explicit.replace(/\/$/, "")

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL
  if (vercelProduction) return `https://${vercelProduction}`

  return "http://localhost:3000"
}

export const siteConfig = {
  name: "Laurisilva Clínica Veterinaria",
  shortName: "Laurisilva",
  url: resolveSiteUrl(),
  locale: "es_ES",
  title: "Veterinario de Exóticos en Tenerife (La Laguna) | Laurisilva",
  description:
    "Clínica veterinaria en La Laguna, Tenerife, especializada en exóticos: reptiles, aves, conejos y peces. También ganadería, perros y gatos. Pide cita.",
}

export function absoluteUrl(path = "/"): string {
  return new URL(path, siteConfig.url).toString()
}
