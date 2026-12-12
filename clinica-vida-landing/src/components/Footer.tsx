import { site } from '../config/site'

export default function Footer() {
  return (
    <footer className="border-t border-petrol/10 bg-sand-light py-10 text-sm text-ink/75">
      <div className="container-x grid gap-6 sm:grid-cols-2">
        <div>
          <p className="font-display text-lg text-petrol">{site.name}</p>
          <p className="mt-2">{site.addressLine1}<br />{site.addressLine2}</p>
        </div>
        <div className="sm:text-right">
          <a href={site.phoneHref} className="font-medium text-petrol">{site.phoneDisplay}</a><br />
          <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Ver localização no mapa</a>
        </div>
      </div>
      <p className="container-x mt-8">
        {site.legalName} · CNPJ {site.cnpj}, com situação cadastral ativa segundo a base Casa dos Dados.{' '}
        <a href={site.cnpjSource} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Ver cadastro</a>
      </p>
      <p className="container-x mt-3">© {new Date().getFullYear()} {site.name}. Todos os direitos reservados.</p>
    </footer>
  )
}
