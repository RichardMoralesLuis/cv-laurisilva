import Link from "next/link"
import { PageShell } from "@/components/layout/PageShell"
import { articles } from "@/lib/data/articles"
import { pageMetadata } from "@/lib/seo/metadata"

export const metadata = pageMetadata(
  "Consejos veterinarios para animales exóticos",
  "Consejos sencillos para cuidar de reptiles, aves, conejos y otras mascotas, y para saber cuándo conviene acudir al veterinario.",
  "/consejos"
)

export default function ConsejosPage() {
  return (
    <PageShell
      title="Consejos"
      intro="Respuestas claras para cuidar mejor de tu animal y saber cuándo pedir ayuda."
      crumbs={[{ name: "Consejos", path: "/consejos" }]}
    >
      <ul className="container mx-auto px-4 py-16 max-w-3xl space-y-6">
        {articles.map((article) => (
          <li key={article.slug} className="rounded-lg border-2 border-border p-6">
            <h2 className="font-heading font-semibold text-xl text-dark">
              <Link href={`/consejos/${article.slug}`} className="hover:text-primary">
                {article.title}
              </Link>
            </h2>
            <p className="text-gray-700 mt-2 leading-relaxed">{article.description}</p>
          </li>
        ))}
      </ul>
    </PageShell>
  )
}
