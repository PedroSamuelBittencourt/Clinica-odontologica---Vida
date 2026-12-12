import { useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { nav, site } from '../config/site'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-petrol/10 bg-paper/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#inicio" className="font-display text-lg leading-none text-petrol sm:text-xl" onClick={() => setOpen(false)}>
          Clínica Vida <span className="block text-[11px] font-sans font-medium tracking-wide text-ink/60">Odontologia</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {nav.map(l => <a key={l.href} href={l.href} className="text-[15px] font-medium text-ink/80 hover:text-petrol">{l.label}</a>)}
          <a href="#contato" className="btn-primary min-h-[44px]">Entre em contato</a>
        </nav>
        <button className="grid h-11 w-11 place-items-center rounded-full text-petrol md:hidden" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="menu-mobile" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="menu-mobile" className="border-t border-petrol/10 bg-paper px-5 pb-6 pt-2 md:hidden" aria-label="Menu mobile">
          {nav.map(l => <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-petrol/10 py-4 text-lg font-medium">{l.label}</a>)}
          <a href={site.phoneHref} className="btn-primary mt-5 w-full"><Phone size={18} />Entre em contato</a>
        </nav>
      )}
    </header>
  )
}
