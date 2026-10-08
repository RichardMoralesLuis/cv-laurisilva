import type { Metadata } from "next"
import { LegalPage } from "@/components/layout/LegalPage"

export const metadata: Metadata = {
  title: "Política de Cookies",
  alternates: { canonical: "/politica-cookies" },
  robots: { index: false, follow: true },
}

export default function PoliticaCookiesPage() {
  return (
    <LegalPage title="Política de Cookies">
      <p>
        Este sitio web no utiliza cookies propias de analítica, publicidad ni seguimiento, por lo que no necesita banner de
        consentimiento.
      </p>

      <h2>Cookies de terceros</h2>
      <p>
        El mapa de la sección de contacto no se carga automáticamente. Solo si pulsas &quot;Ver mapa&quot; se carga Google
        Maps, que puede instalar sus propias cookies. Puedes consultar su uso en la política de cookies de Google
        (policies.google.com/technologies/cookies).
      </p>

      <h2>Cómo gestionar las cookies</h2>
      <p>
        Puedes bloquear o eliminar las cookies desde la configuración de tu navegador. Si en el futuro se incorporan
        herramientas de analítica que usen cookies, esta política se actualizará y se solicitará tu consentimiento.
      </p>
    </LegalPage>
  )
}
