import type { Metadata } from "next"
import { LegalPage } from "@/components/layout/LegalPage"
import { legalInfo } from "@/lib/data/legal"

export const metadata: Metadata = {
  title: "Política de Privacidad",
  alternates: { canonical: "/politica-privacidad" },
  robots: { index: false, follow: true },
}

export default function PoliticaPrivacidadPage() {
  return (
    <LegalPage title="Política de Privacidad">
      <p>
        Esta política explica cómo tratamos los datos personales que nos facilitas al contactar con nosotros, conforme al
        Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).
      </p>

      <h2>Responsable del tratamiento</h2>
      <ul>
        <li>Titular: {legalInfo.owner}</li>
        <li>CIF/NIF: {legalInfo.taxId}</li>
        <li>Domicilio: {legalInfo.address}</li>
        <li>Email: {legalInfo.email}</li>
      </ul>

      <h2>Qué datos tratamos y con qué finalidad</h2>
      <p>
        Este sitio web no dispone de formularios. Solo tratamos los datos que nos envías voluntariamente por teléfono,
        WhatsApp o email (nombre, datos de contacto y datos de tu animal) para responder a tu consulta, gestionar citas y
        prestar los servicios veterinarios solicitados.
      </p>

      <h2>Legitimación</h2>
      <p>
        La base legal es tu consentimiento al contactar con nosotros y, en su caso, la ejecución de la relación de
        prestación de servicios veterinarios y el cumplimiento de obligaciones legales.
      </p>

      <h2>Conservación</h2>
      <p>
        Conservamos los datos mientras dure la relación y, después, durante los plazos exigidos por la normativa aplicable.
      </p>

      <h2>Destinatarios</h2>
      <p>
        No cedemos tus datos a terceros salvo obligación legal. Si nos escribes por WhatsApp o email, esos servicios son
        prestados por terceros (Meta Platforms y Google) con sus propias políticas de privacidad.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a{" "}
        <a href={`mailto:${legalInfo.email}`} className="text-primary hover:underline">{legalInfo.email}</a>. Si
        consideras que no hemos atendido correctamente tu solicitud, puedes reclamar ante la Agencia Española de
        Protección de Datos (www.aepd.es).
      </p>
    </LegalPage>
  )
}
