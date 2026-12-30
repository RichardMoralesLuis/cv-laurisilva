import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { hasPendingLegalInfo, legalInfo } from "@/lib/data/legal"

export function LegalPage({
  title,
  children,
}: Readonly<{
  title: string
  children: React.ReactNode
}>) {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <div className="bg-dark pt-36 pb-12">
          <div className="container mx-auto px-4">
            <h1 className="font-heading font-bold text-3xl md:text-4xl text-white">{title}</h1>
            <p className="text-gray-300 mt-2 text-sm">Última actualización: {legalInfo.lastUpdated}</p>
          </div>
        </div>
        <article className="container mx-auto px-4 py-12 max-w-3xl text-gray-700 leading-relaxed space-y-4 [&_h2]:font-heading [&_h2]:font-semibold [&_h2]:text-xl [&_h2]:text-dark [&_h2]:pt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1">
          {hasPendingLegalInfo && (
            <p className="rounded-lg border-2 border-secondary bg-secondary/10 p-4 text-sm text-dark">
              Faltan datos del titular por completar en <code>lib/data/legal.ts</code> (marcados como PENDIENTE).
            </p>
          )}
          {children}
        </article>
      </main>
      <Footer />
    </div>
  )
}
