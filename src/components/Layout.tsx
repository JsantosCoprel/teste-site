import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { CONTATOS, EMPRESAS_RESUMO, EMPRESA_ATALHOS, SERVICE_GROUPS_INFO, allPages, cooperativa, comunidade } from '../data/site'
import { A11yWidget, BrandStrip, CookieBanner, Nps } from './Extras'
import { Icon, Logo, SocialIcon } from './Icon'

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

const SOCIAIS = [
  { n: 'facebook', href: 'https://www.facebook.com/coprel/', label: 'Facebook' },
  { n: 'youtube', href: 'https://www.youtube.com/user/coprel', label: 'YouTube' },
  { n: 'instagram', href: 'https://www.instagram.com/coprelenergia/', label: 'Instagram' },
  { n: 'linkedin', href: 'https://www.linkedin.com/company/coprel/', label: 'LinkedIn' },
  { n: 'spotify', href: 'https://open.spotify.com/search/coprelcast', label: 'Spotify' },
]

function Mega({ id }: { id: Exclude<MenuId, null> }) {
  if (id === 'servicos') {
    return (
      <div className="wrap mega-svc">
        {SERVICE_GROUPS_INFO.map((g) => (
          <div key={g.name}>
            <h3 className="mega-gh"><span className="mega-ic"><Icon name={g.icon} size={16} /></span>{g.name}</h3>
            <ul>
              {g.paths.map((path) => allPages.find((p) => p.path === path)).filter(Boolean).map((p) => <li key={p!.path}><Link to={p!.path}>{p!.title}</Link></li>)}
            </ul>
          </div>
        ))}
        <div className="mega-emp">
          <strong>Para sua empresa:</strong>
          {EMPRESA_ATALHOS.slice(0, 5).map((a) => <Link key={a.href} to={a.href}>{a.title}</Link>)}
          <Link to="/para-sua-empresa" className="more">Ver tudo →</Link>
        </div>
        <div style={{ gridColumn: '1 / -1' }}><Link to="/servicos" className="btn btn-primary">Ver todos os serviços</Link></div>
      </div>
    )
  }
  if (id === 'empresas') {
    return (
      <div className="wrap">
        {EMPRESAS_RESUMO.map((e) => (
          <Link key={e.path} to={e.path} className="mega-card">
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
      <div className="mega-card" style={{ background: 'var(--indigo)' }}>
        <strong style={{ color: 'var(--lime)' }}>{id === 'cooperativa' ? 'A Cooperativa' : 'Comunidade'}</strong>
        <span style={{ color: '#D9D7F0' }}>{id === 'cooperativa' ? 'Quem somos, governança e prestação de contas aos cooperantes.' : 'Programas e ações nos municípios onde a Coprel atua.'}</span>
        <Link to={`/${id}`} style={{ color: '#fff', fontSize: 15 }}>Ver tudo →</Link>
      </div>
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState<MenuId>(null)
  const [mobile, setMobile] = useState(false)
  const [q, setQ] = useState('')
  const loc = useLocation()
  const nav = useNavigate()
  const ref = useRef<HTMLDivElement>(null)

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
    <header>
      <BrandStrip />
      <div className="topbar"><div className="wrap">
        <span className="row" style={{ gap: '4px 18px' }}>
          <span className="lbl">Atendimento Gratuito 24h:</span>
          <a href="tel:116" className="keep"><Icon name="tel" size={15} />116</a>
          <a href="tel:08001160116"><Icon name="tel" size={15} />0800 116 0116</a>
          <a href="tel:08000513196"><Icon name="tel" size={15} />0800 051 3196</a>
          <a href={CONTATOS.whatsappLink} className="keep"><Icon name="whats" size={15} />0800 701 3196</a>
        </span>
        <span className="row">
          <span className="social">{SOCIAIS.map((s) => <a key={s.n} href={s.href} aria-label={s.label}><SocialIcon name={s.n} /></a>)}</span>
        </span>
      </div></div>

      <div className="band"><div className="wrap">
        <Link to="/" className="logo" aria-label="Coprel, página inicial"><Logo /></Link>
        <form className="band-search" role="search" onSubmit={(e) => { e.preventDefault(); nav(`/busca?q=${encodeURIComponent(q)}`) }}>
          <label htmlFor="busca-topo" className="sr-only">O que você procura?</label>
          <input id="busca-topo" type="search" placeholder="O que você procura?" value={q} onChange={(e) => setQ(e.target.value)} />
          <button type="submit" aria-label="Buscar"><Icon name="busca" size={24} /></button>
        </form>
        <a className="disco" href={CONTATOS.discoprel} target="_blank" rel="noreferrer">
          <span className="d1"><span>dis</span>coprel</span>
          <span className="d2"><span>atendimento<b>online</b></span><Icon name="entrar" size={26} /></span>
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </div></div>

      <div className="navbar" ref={ref}><div className="wrap" style={{ position: 'static' }}>
        <nav aria-label="Principal" className={`nav ${mobile ? 'open' : ''}`}>
          {items.map((it) => (
            <div key={it.id}>
              <button className={`nav-btn ${loc.pathname.startsWith('/' + it.id) ? 'active' : ''}`} aria-expanded={open === it.id} aria-controls={`mega-${it.id}`} onClick={() => setOpen(open === it.id ? null : it.id)}>
                {it.label} <Icon name="baixo" size={18} />
              </button>
              {open === it.id && <div className="mega" id={`mega-${it.id}`}><Mega id={it.id} /></div>}
            </div>
          ))}
          <NavLink to="/noticias" className="nav-btn">Notícias</NavLink>
          <NavLink to="/atendimento" className="nav-btn">Atendimento</NavLink>
        </nav>
        <button className="nav-btn menu-toggle" style={{ justifyContent: 'flex-start' }} aria-expanded={mobile} onClick={() => setMobile(!mobile)}><Icon name={mobile ? 'fechar' : 'menu'} /> Menu</button>
      </div></div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="top">
          <Logo />
          <div className="phones">
            <span>Atendimento Gratuito 24h:</span>
            <a href="tel:116">116</a>
            <a href="tel:08001160116">0800 116 0116</a>
            <a href="tel:08000513196">0800 051 3196</a>
            <a href={CONTATOS.whatsappLink}>WhatsApp 0800 701 3196</a>
          </div>
        </div>
        <div className="cols">
          <div>
            <h2>Facilidades</h2>
            <ul>
              <li><Link to="/servicos/segunda-via">2ª via da fatura</Link></li>
              <li><Link to="/servicos/nova-ligacao">Quero ser cliente</Link></li>
              <li><Link to="/servicos/debito-automatico">Débito automático</Link></li>
              <li><Link to="/servicos/falta-de-energia">Falta de energia</Link></li>
              <li><Link to="/servicos/tarifas">Tarifas</Link></li>
            </ul>
          </div>
          <div>
            <h2>Nossas empresas</h2>
            <ul>
              <li><Link to="/empresas/distribuicao">Distribuição</Link></li>
              <li><Link to="/empresas/geracao">Geração</Link></li>
              <li><Link to="/empresas/comercializacao">Comercialização</Link></li>
              <li><Link to="/empresas/solucoes">Coprel Soluções</Link></li>
              <li><Link to="/empresas/telecom">Coprel Telecom</Link></li>
            </ul>
          </div>
          <div>
            <h2>A Cooperativa</h2>
            <ul>
              <li><Link to="/cooperativa/quem-somos">Quem somos</Link></li>
              <li><Link to="/cooperativa/governanca">Governança</Link></li>
              <li><Link to="/cooperativa/transparencia">Transparência</Link></li>
              <li><Link to="/trabalhe-conosco">Trabalhe conosco</Link></li>
              <li><Link to="/fornecedores">Seja um fornecedor</Link></li>
            </ul>
          </div>
          <div>
            <h2>Atendimento</h2>
            <ul>
              <li><a href={CONTATOS.discoprel}>Discoprel online</a></li>
              <li><Link to="/atendimento/locais">Locais de atendimento</Link></li>
              <li><Link to="/atendimento/ouvidoria">Ouvidoria</Link></li>
              <li><Link to="/atendimento/fale-conosco">Fale conosco</Link></li>
              <li><Link to="/atendimento/duvidas-frequentes">Dúvidas frequentes</Link></li>
            </ul>
          </div>
          <div>
            <h2>Coprel</h2>
            <p>{CONTATOS.endereco}<br />{CONTATOS.fixo}<br /><a href={`mailto:${CONTATOS.email}`}>{CONTATOS.email}</a></p>
            <div className="social" style={{ marginTop: 14 }}>{SOCIAIS.map((s) => <a key={s.n} href={s.href} aria-label={s.label} style={{ background: 'var(--lime)', color: 'var(--indigo)', width: 30, height: 30, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}><SocialIcon name={s.n} /></a>)}</div>
          </div>
        </div>
        <div className="base">
          <span>© Coprel · <Link to="/privacidade">Privacidade (LGPD)</Link> · Encarregado de dados: privacidade@coprel.com.br · <Link to="/acessibilidade">Acessibilidade</Link> · <Link to="/mapa-do-site">Mapa do site</Link></span>
          <span><a href="https://intranet.coprel.com.br/home/">Intranet</a> · Webmail · Selo CCEE · Somoscoop</span>
        </div>
      </div>
    </footer>
  )
}

export function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) { setTimeout(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'smooth' }), 60) }
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return (
    <>
      <a href="#conteudo" className="skip">Pular para o conteúdo</a>
      <div className="pbar"><div className="wrap">
        <span><strong>Protótipo</strong> da proposta do novo site. Itens entre [colchetes] ainda serão preenchidos.</span>
        <span className="row"><Link to="/proposta">Ver análise e proposta</Link><Link to="/mapa-do-site">De-para das URLs</Link></span>
      </div></div>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Outlet />
      </main>
      <Nps />
      <Footer />
      <CookieBanner />
      <A11yWidget />
    </>
  )
}
