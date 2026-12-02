import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { CONTATOS, EMPRESAS_RESUMO, SERVICE_GROUPS, allPages, cooperativa, comunidade } from '../data/site'
import { Icon, Logo } from './Icon'

type MenuId = 'servicos' | 'empresas' | 'cooperativa' | 'comunidade' | null

function ext(href: string) {
  return /^(https?:|tel:|mailto:)/.test(href)
}

export function SmartLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  if (ext(href) || href.startsWith('#')) {
    const blank = /^https?:/.test(href)
    return <a href={href} className={className} {...(blank ? { target: '_blank', rel: 'noreferrer' } : {})}>{children}{blank && <span className="sr-only"> (abre em nova aba)</span>}</a>
  }
  return <Link to={href} className={className}>{children}</Link>
}

function Mega({ id }: { id: Exclude<MenuId, null> }) {
  if (id === 'servicos') {
    return (
      <div className="wrap">
        {SERVICE_GROUPS.map((g) => (
          <div key={g}>
            <h3>{g}</h3>
            <ul>
              {allPages.filter((p) => p.group === g).map((p) => <li key={p.path}><Link to={p.path}>{p.title}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
    )
  }
  if (id === 'empresas') {
    return (
      <div className="wrap">
        {EMPRESAS_RESUMO.map((e) => (
          <Link key={e.path} to={e.path} className="mega-card" style={{ borderTop: `4px solid ${e.cor}` }}>
            <strong>{e.nome}</strong>
            <span>{e.desc}</span>
          </Link>
        ))}
      </div>
    )
  }
  const list = id === 'cooperativa' ? cooperativa : comunidade
  const half = Math.ceil(list.length / 2)
  return (
    <div className="wrap">
      {[list.slice(0, half), list.slice(half)].map((col, i) => (
        <div key={i}><ul>{col.map((p) => <li key={p.path}><Link to={p.path}>{p.title}</Link></li>)}</ul></div>
      ))}
      <div className="box" style={{ background: 'var(--bg-soft)', border: 0 }}>
        <p style={{ fontSize: 14, color: 'var(--muted)' }}>{id === 'cooperativa' ? 'Quem somos, governança e prestação de contas aos cooperantes.' : 'Programas, ações locais e materiais de segurança.'}</p>
        <Link to={`/${id}`} style={{ display: 'inline-block', marginTop: 10, fontWeight: 600 }}>Ver tudo</Link>
      </div>
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState<MenuId>(null)
  const [mobile, setMobile] = useState(false)
  const loc = useLocation()
  const ref = useRef<HTMLElement>(null)

  useEffect(() => { setOpen(null); setMobile(false) }, [loc.pathname])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null) }
    const onClick = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])

  const items: { id: Exclude<MenuId, null>; label: string }[] = [
    { id: 'servicos', label: 'Serviços' },
    { id: 'empresas', label: 'Nossas empresas' },
    { id: 'cooperativa', label: 'A Cooperativa' },
    { id: 'comunidade', label: 'Comunidade' },
  ]

  return (
    <header className="hdr" ref={ref}>
      <div className="wrap">
        <Link to="/" aria-label="Coprel, página inicial" style={{ textDecoration: 'none' }}><Logo /></Link>
        <nav aria-label="Principal" className={`nav ${mobile ? 'open' : ''}`}>
          {items.map((it) => (
            <div key={it.id}>
              <button className={`nav-btn ${loc.pathname.startsWith('/' + it.id) ? 'active' : ''}`} aria-expanded={open === it.id} aria-controls={`mega-${it.id}`} onClick={() => setOpen(open === it.id ? null : it.id)}>
                {it.label} <Icon name="baixo" size={16} />
              </button>
              {open === it.id && <div className="mega" id={`mega-${it.id}`}><Mega id={it.id} /></div>}
            </div>
          ))}
          <NavLink to="/noticias" className="nav-btn">Notícias</NavLink>
          <NavLink to="/atendimento" className="nav-btn">Atendimento</NavLink>
        </nav>
        <div className="hdr-actions">
          <Link to="/busca" className="btn btn-secondary hide-m" aria-label="Buscar no site"><Icon name="busca" size={18} /></Link>
          <a href={CONTATOS.discoprel} className="btn btn-primary hide-m" target="_blank" rel="noreferrer">Discoprel<span className="sr-only"> (abre em nova aba)</span></a>
          <button className="btn btn-secondary menu-toggle" aria-expanded={mobile} aria-label="Abrir menu" onClick={() => setMobile(!mobile)}><Icon name={mobile ? 'fechar' : 'menu'} /></button>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="cols">
          <div>
            <span className="logo-word" style={{ color: '#fff' }}>coprel</span>
            <p style={{ marginTop: 12 }}>{CONTATOS.endereco}<br />{CONTATOS.fixo}</p>
          </div>
          <div>
            <h2>Atendimento</h2>
            <ul>
              <li>Emergência 24h: <a href="tel:116">116</a></li>
              <li><a href="tel:08001160116">{CONTATOS.gratuito}</a></li>
              <li><a href={CONTATOS.whatsappLink}>WhatsApp {CONTATOS.whatsapp}</a></li>
              <li><Link to="/atendimento/locais">Locais de atendimento</Link></li>
              <li><Link to="/atendimento/ouvidoria">Ouvidoria</Link></li>
            </ul>
          </div>
          <div>
            <h2>Serviços mais usados</h2>
            <ul>
              <li><Link to="/servicos/segunda-via">2ª via da fatura</Link></li>
              <li><Link to="/servicos/falta-de-energia">Falta de energia</Link></li>
              <li><Link to="/servicos/nova-ligacao">Nova ligação</Link></li>
              <li><Link to="/servicos/tarifas">Tarifas</Link></li>
              <li><Link to="/servicos/geracao-distribuida">Geração distribuída</Link></li>
            </ul>
          </div>
          <div>
            <h2>Nossas empresas</h2>
            <ul>{EMPRESAS_RESUMO.map((e) => <li key={e.path}><Link to={e.path}>{e.nome}</Link></li>)}</ul>
          </div>
          <div>
            <h2>Institucional</h2>
            <ul>
              <li><Link to="/cooperativa/transparencia">Transparência</Link></li>
              <li><Link to="/trabalhe-conosco">Trabalhe conosco</Link></li>
              <li><Link to="/fornecedores">Seja um fornecedor</Link></li>
              <li><Link to="/privacidade">Privacidade (LGPD)</Link></li>
              <li><Link to="/acessibilidade">Acessibilidade</Link></li>
              <li><Link to="/mapa-do-site">Mapa do site</Link></li>
            </ul>
          </div>
        </div>
        <div className="base">
          <span>© Coprel Cooperativa · Encarregado de dados: [nome] · [e-mail]</span>
          <span><a href="https://intranet.coprel.com.br/home/">Intranet</a> · Webmail · Facebook · Instagram · YouTube · LinkedIn · Spotify</span>
        </div>
      </div>
    </footer>
  )
}

export function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <a href="#conteudo" className="skip">Pular para o conteúdo</a>
      <div className="pbar"><div className="wrap">
        <span><strong>Protótipo</strong> da proposta de novo site. Conteúdo entre [colchetes] ainda será migrado.</span>
        <span className="row"><Link to="/proposta">Ver análise e proposta</Link><Link to="/mapa-do-site">De-para das URLs</Link></span>
      </div></div>
      <div className="topbar"><div className="wrap">
        <span className="row">
          <span><span className="dot" aria-hidden="true" />Emergência 24h: <strong><a href="tel:116">116</a></strong> ou <strong><a href="tel:08001160116">{CONTATOS.gratuito}</a></strong></span>
          <span>WhatsApp: <strong><a href={CONTATOS.whatsappLink}>{CONTATOS.whatsapp}</a></strong></span>
        </span>
        <span className="row">
          <Link to="/trabalhe-conosco">Trabalhe conosco</Link>
          <Link to="/fornecedores">Fornecedores</Link>
          <a href="https://intranet.coprel.com.br/home/">Intranet</a>
        </span>
      </div></div>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
