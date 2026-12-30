import { MetadataRoute } from "next"
import { articles } from "@/lib/data/articles"
import { specialties } from "@/lib/data/specialties"
import { absoluteUrl } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/") },
    { url: absoluteUrl("/especialidades") },
    ...specialties.map(({ slug }) => ({ url: absoluteUrl(`/especialidades/${slug}`) })),
    { url: absoluteUrl("/equipo") },
    { url: absoluteUrl("/consejos") },
    ...articles.map(({ slug, published }) => ({ url: absoluteUrl(`/consejos/${slug}`), lastModified: published })),
  ]
}
