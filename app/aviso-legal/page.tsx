import type { Metadata } from "next"
import { LegalPage } from "@/components/layout/LegalPage"
import { legalInfo } from "@/lib/data/legal"

export const metadata: Metadata = {
  title: "Aviso Legal",
  alternates: { canonical: "/aviso-legal" },
  robots: { index: false, follow: true },
}

export default function AvisoLegalPage() {
  return (
    <LegalPage title="Aviso Legal">
      <p>
        En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio
        Electrónico (LSSI-CE), se informa de los datos identificativos del titular de este sitio web.
      </p>

      <h2>Datos del titular</h2>
      <ul>
        <li>Titular: {legalInfo.owner}</li>
        <li>CIF/NIF: {legalInfo.taxId}</li>
        <li>Domicilio: {legalInfo.address}</li>
        <li>Email: {legalInfo.email}</li>
        <li>Teléfono: {legalInfo.phone}</li>
        <li>Datos registrales: {legalInfo.registry}</li>
        <li>Colegio profesional: {legalInfo.professionalBody}</li>
        <li>Director técnico: {legalInfo.technicalDirector}, colegiado n.º {legalInfo.collegiateNumber}</li>
        <li>Titulación profesional: {legalInfo.degree}</li>
        <li>Normas profesionales aplicables: Código Deontológico para el Ejercicio de la Profesión Veterinaria</li>
      </ul>

      <h2>Objeto</h2>
      <p>
        Este sitio web tiene carácter informativo sobre los servicios veterinarios que presta la clínica. El acceso y uso
        del sitio atribuye la condición de usuario e implica la aceptación de este aviso legal.
      </p>

      <h2>Propiedad intelectual</h2>
      <p>
        Los textos, imágenes, logotipos y diseño de este sitio web pertenecen al titular o se usan con autorización de sus
        propietarios. Queda prohibida su reproducción sin autorización expresa. Las marcas comerciales de terceros que se
        muestran pertenecen a sus respectivos titulares.
      </p>

      <h2>Responsabilidad</h2>
      <p>
        La información de este sitio web no sustituye a la consulta veterinaria. El titular no se responsabiliza del uso
        que se haga de la información publicada ni de los contenidos de sitios web de terceros enlazados.
      </p>

      <h2>Legislación aplicable</h2>
      <p>
        Este aviso legal se rige por la legislación española. Para cualquier controversia, las partes se someten a los
        juzgados y tribunales que correspondan conforme a la normativa vigente.
      </p>
    </LegalPage>
  )
}
