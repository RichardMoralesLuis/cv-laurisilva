import Link from "next/link"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { WhatsAppButton } from "@/components/ui/WhatsAppButton"
import { breadcrumbJsonLd, serializeJsonLd } from "@/lib/seo/jsonld"

export interface Crumb {
  name: string
  path: string
}

export function PageShell({
  title,
  intro,
  crumbs,
  jsonLd,
  children,
}: Readonly<{
  title: string
  intro?: string
  crumbs: Crumb[]
  jsonLd?: unknown
  children: React.ReactNode
}>) {
  const trail = [{ name: "Inicio", path: "/" }, ...crumbs]

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd(trail)) }}
      />
      {jsonLd !== undefined && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      )}
      <Header />
      <WhatsAppButton />
      <main>
        <div className="bg-dark pt-36 pb-14">
          <div className="container mx-auto px-4 max-w-5xl">
            <nav aria-label="Ruta de navegación" className="text-sm text-gray-300 mb-4">
              <ol className="flex flex-wrap gap-2">
                {trail.map((crumb, index) => (
                  <li key={crumb.path} className="flex gap-2">
                    {index < trail.length - 1 ? (
                      <>
                        <Link href={crumb.path} className="hover:text-white underline-offset-4 hover:underline">
                          {crumb.name}
                        </Link>
                        <span aria-hidden>/</span>
                      </>
                    ) : (
                      <span aria-current="page">{crumb.name}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <h1 className="font-heading font-bold text-3xl md:text-5xl text-white">{title}</h1>
            {intro && <p className="text-lg text-gray-200 mt-5 max-w-3xl leading-relaxed">{intro}</p>}
          </div>
        </div>
        {children}
      </main>
      <Footer />
    </div>
  )
}
