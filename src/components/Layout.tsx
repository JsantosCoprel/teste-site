import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { CONTATOS, EMPRESAS_RESUMO, EMPRESA_ATALHOS, SECTIONS, SERVICE_GROUPS_INFO, allPages, cooperativa, comunidade, findPage } from '../data/site'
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
  const [busca, setBusca] = useState(false)
  const [q, setQ] = useState('')
  const loc = useLocation()
  const nav = useNavigate()
  const ref = useRef<HTMLDivElement>(null)
  const buscaRef = useRef<HTMLInputElement>(null)

  useEffect(() => { setOpen(null); setMobile(false); setBusca(false) }, [loc.pathname, loc.hash])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(null); setMobile(false) } }
    const onClick = (e: MouseEvent) => { if (window.innerWidth > 1080 && ref.current && !ref.current.contains(e.target as Node)) setOpen(null) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])
  // trava a rolagem da página com o menu aberto no celular
  const bandRef = useRef<HTMLElement>(null)
  useEffect(() => {
    if (mobile && bandRef.current) document.documentElement.style.setProperty('--hdr', `${Math.round(bandRef.current.getBoundingClientRect().bottom)}px`)
    document.documentElement.classList.toggle('menu-aberto', mobile)
    return () => document.documentElement.classList.remove('menu-aberto')
  }, [mobile])
  useEffect(() => { if (busca) buscaRef.current?.focus() }, [busca])

  const items: { id: Exclude<MenuId, null>; label: string }[] = [
    { id: 'servicos', label: 'Serviços' },
    { id: 'empresas', label: 'Nossas empresas' },
    { id: 'cooperativa', label: 'A Cooperativa' },
    { id: 'comunidade', label: 'Comunidade' },
  ]

  return (
    <>
      <BrandStrip />
      <div className="topbar"><div className="wrap">
        <span className="row" style={{ gap: '4px 18px' }}>
          <span className="lbl">Atendimento Gratuito 24h:</span>
          <a href="tel:116"><Icon name="tel" size={15} />116</a>
          <a href="tel:08001160116"><Icon name="tel" size={15} />0800 116 0116</a>
          <a href="tel:08000513196"><Icon name="tel" size={15} />0800 051 3196</a>
          <a href={CONTATOS.whatsappLink}><Icon name="whats" size={15} />0800 701 3196</a>
        </span>
        <span className="row">
          <span className="social">{SOCIAIS.map((s) => <a key={s.n} href={s.href} aria-label={s.label}><SocialIcon name={s.n} /></a>)}</span>
        </span>
      </div></div>

      <header className="band" ref={bandRef}><div className="wrap">
        <Link to="/" className="logo" aria-label="Coprel, página inicial"><Logo /></Link>
        <form className={`band-search ${busca ? 'open' : ''}`} role="search" onSubmit={(e) => { e.preventDefault(); nav(`/busca?q=${encodeURIComponent(q)}`) }}>
          <label htmlFor="busca-topo" className="sr-only">O que você procura?</label>
          <input ref={buscaRef} id="busca-topo" type="search" enterKeyHint="search" placeholder="O que você procura?" value={q} onChange={(e) => setQ(e.target.value)} />
          <button type="submit" aria-label="Buscar"><Icon name="busca" size={24} /></button>
        </form>
        <button className="m-btn m-only" aria-label={busca ? 'Fechar busca' : 'Buscar no site'} aria-expanded={busca} onClick={() => { setBusca(!busca); setMobile(false) }}><Icon name={busca ? 'fechar' : 'busca'} size={22} /></button>
        <a className="disco" href={CONTATOS.discoprel} target="_blank" rel="noreferrer">
          <span className="d1"><span>dis</span>coprel</span>
          <span className="d2"><span>atendimento<b>online</b></span><Icon name="entrar" size={26} /></span>
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
        <button className="m-btn m-only m-menu" aria-label={mobile ? 'Fechar menu' : 'Abrir menu'} aria-expanded={mobile} aria-controls="menu-principal" onClick={() => { setMobile(!mobile); setBusca(false) }}><Icon name={mobile ? 'fechar' : 'menu'} size={24} /></button>
      </div></header>

      <div className="navbar" ref={ref}><div className="wrap" style={{ position: 'static' }}>
        <nav aria-label="Principal" id="menu-principal" className={`nav ${mobile ? 'open' : ''}`}>
          {items.map((it) => (
            <div key={it.id} className="nav-item">
              <button className={`nav-btn ${loc.pathname.startsWith('/' + it.id) ? 'active' : ''}`} aria-expanded={open === it.id} aria-controls={`mega-${it.id}`} onClick={() => setOpen(open === it.id ? null : it.id)}>
                {it.label} <Icon name="baixo" size={18} />
              </button>
              {open === it.id && <div className="mega" id={`mega-${it.id}`}><Mega id={it.id} /></div>}
            </div>
          ))}
          <NavLink to="/noticias" className="nav-btn">Notícias</NavLink>
          <NavLink to="/atendimento" className="nav-btn">Atendimento</NavLink>
          <div className="drawer-extra">
            <div className="drawer-tels">
              <strong>Atendimento gratuito 24h</strong>
              <a href="tel:116" className="btn btn-lime"><Icon name="tel" size={18} />Ligar 116</a>
              <a href={CONTATOS.whatsappLink} className="btn btn-secondary"><Icon name="whats" size={18} />WhatsApp</a>
              <a href="tel:08001160116">0800 116 0116</a>
              <a href="tel:08000513196">0800 051 3196</a>
            </div>
            <div className="drawer-links">
              <Link to="/para-sua-empresa">Para sua empresa</Link>
              <Link to="/atendimento/locais">Locais de atendimento</Link>
              <Link to="/trabalhe-conosco">Trabalhe conosco</Link>
              <Link to="/fornecedores">Fornecedores</Link>
              <button type="button" onClick={() => { setMobile(false); window.dispatchEvent(new Event('coprel:a11y')) }}><Icon name="acess" size={18} /> Acessibilidade</button>
            </div>
            <span className="social">{SOCIAIS.map((s) => <a key={s.n} href={s.href} aria-label={s.label}><SocialIcon name={s.n} /></a>)}</span>
          </div>
        </nav>
      </div></div>
    </>
  )
}

function BottomBar() {
  const { pathname } = useLocation()
  const item = (to: string, icon: string, label: string) => (
    <Link to={to} className={pathname === to ? 'on' : undefined} aria-current={pathname === to ? 'page' : undefined}><Icon name={icon} size={22} /><span>{label}</span></Link>
  )
  return (
    <nav className="bbar" aria-label="Atalhos">
      {item('/', 'casa', 'Início')}
      {item('/servicos', 'grade', 'Serviços')}
      {item('/servicos/segunda-via', 'fatura', '2ª via')}
      {item('/servicos/falta-de-energia', 'raio', 'Sem luz')}
      <a href={CONTATOS.whatsappLink} target="_blank" rel="noreferrer"><Icon name="whats" size={22} /><span>WhatsApp</span></a>
    </nav>
  )
}

const COLS: { h: string; links: [string, string][] }[] = [
  { h: 'Facilidades', links: [['/servicos/segunda-via', '2ª via da fatura'], ['/servicos/nova-ligacao', 'Quero ser cliente'], ['/servicos/debito-automatico', 'Débito automático'], ['/servicos/falta-de-energia', 'Falta de energia'], ['/servicos/tarifas', 'Tarifas']] },
  { h: 'Nossas empresas', links: [['/empresas/distribuicao', 'Distribuição'], ['/empresas/geracao', 'Geração'], ['/empresas/comercializacao', 'Comercialização'], ['/empresas/solucoes', 'Coprel Soluções'], ['/empresas/telecom', 'Coprel Telecom']] },
  { h: 'A Cooperativa', links: [['/cooperativa/quem-somos', 'Quem somos'], ['/cooperativa/governanca', 'Governança'], ['/cooperativa/transparencia', 'Transparência'], ['/trabalhe-conosco', 'Trabalhe conosco'], ['/fornecedores', 'Seja um fornecedor']] },
  { h: 'Atendimento', links: [[CONTATOS.discoprel, 'Discoprel online'], ['/atendimento/locais', 'Locais de atendimento'], ['/atendimento/ouvidoria', 'Ouvidoria'], ['/atendimento/fale-conosco', 'Fale conosco'], ['/atendimento/duvidas-frequentes', 'Dúvidas frequentes']] },
]

function FooterCol({ h, links }: { h: string; links: [string, string][] }) {
  const [open, setOpen] = useState(false)
  const id = 'f-' + h.toLowerCase().replace(/[^a-z]+/g, '-')
  return (
    <div className={`fcol ${open ? 'open' : ''}`}>
      <h2><button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>{h}<Icon name="baixo" size={18} /></button></h2>
      <ul id={id}>{links.map(([to, t]) => <li key={to}><SmartLink href={to}>{t}</SmartLink></li>)}</ul>
    </div>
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
          {COLS.map((c) => <FooterCol key={c.h} {...c} />)}
          <div className="fcol-info">
            <h2>Coprel</h2>
            <p>{CONTATOS.endereco}<br />{CONTATOS.fixo}<br /><a href={`mailto:${CONTATOS.email}`}>{CONTATOS.email}</a></p>
            <div className="social" style={{ marginTop: 14 }}>{SOCIAIS.map((s) => <a key={s.n} href={s.href} aria-label={s.label} style={{ background: 'var(--lime)', color: 'var(--indigo)', width: 36, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}><SocialIcon name={s.n} /></a>)}</div>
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

/** No celular as tabelas viram cartões: cada célula recebe o nome da coluna */
function useTableLabels() {
  useEffect(() => {
    const label = () => document.querySelectorAll('main table').forEach((t) => {
      const heads = [...t.querySelectorAll('thead th')].map((h) => h.textContent?.trim() || '')
      t.querySelectorAll('tbody tr').forEach((tr) => [...tr.children].forEach((c, i) => { if (heads[i] && c.getAttribute('data-label') !== heads[i]) c.setAttribute('data-label', heads[i]) }))
    })
    label()
    const main = document.getElementById('conteudo')
    if (!main) return
    const mo = new MutationObserver(label)
    mo.observe(main, { childList: true, subtree: true })
    return () => mo.disconnect()
  }, [])
}

const EXTRA_META: Record<string, [string, string]> = {
  '/': ['Coprel | Cooperativa de Energia', 'Coprel, cooperativa de energia do RS. Segunda via da fatura, falta de energia, ligação nova, geração distribuída, tarifas e atendimento 24h pelo 116.'],
  '/para-sua-empresa': ['Para sua empresa', 'Mercado livre de energia, Grupo A, O&M de usinas, geração distribuída e projetos para empresas e produtores rurais.'],
  '/atendimento/locais': ['Locais de atendimento', 'Endereços e horários das unidades de atendimento, correspondentes e sindicatos parceiros da Coprel por município.'],
  '/mapa-do-site': ['Mapa do site', 'Todas as páginas do site da Coprel e o endereço que cada uma substitui no site atual.'],
  '/proposta': ['Proposta do novo site', 'Análise do site atual da Coprel e proposta de nova organização, com conformidade à REN ANEEL 1.000, LBI e LGPD.'],
  '/busca': ['Busca', 'Busque serviços e informações no site da Coprel.'],
}

/** Título e descrição de cada página para buscadores e compartilhamento */
function useMeta(pathname: string) {
  useEffect(() => {
    const p = findPage(pathname)
    const sec = SECTIONS.find((x) => x.path === pathname)
    const [t, d] = EXTRA_META[pathname] ?? (p ? [p.title, p.summary] : sec ? [sec.label, sec.desc] : ['Página não encontrada', 'A página procurada não existe no site da Coprel.'])
    document.title = pathname === '/' ? t : `${t} | Coprel`
    const set = (sel: string, attr: string, key: string, val: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(sel)
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
      el.content = val
    }
    set('meta[name="description"]', 'name', 'description', d)
    set('meta[property="og:title"]', 'property', 'og:title', document.title)
    set('meta[property="og:description"]', 'property', 'og:description', d)
    let can = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!can) { can = document.createElement('link'); can.rel = 'canonical'; document.head.appendChild(can) }
    can.href = location.origin + pathname
  }, [pathname])
}

export function Layout() {
  const { pathname, hash } = useLocation()
  useTableLabels()
  useMeta(pathname)
  useEffect(() => {
    if (hash) { setTimeout(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'smooth' }), 60) }
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return (
    <>
      <a href="#conteudo" className="skip">Pular para o conteúdo</a>
      <div className="pbar"><div className="wrap">
        <span><strong>Protótipo</strong><span className="d-only"> da proposta do novo site. Itens entre [colchetes] ainda serão preenchidos.</span></span>
        <span className="row"><Link to="/proposta"><span className="d-only">Ver análise e </span>proposta</Link><Link to="/mapa-do-site">De-para<span className="d-only"> das URLs</span></Link></span>
      </div></div>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Outlet />
      </main>
      <Nps />
      <Footer />
      <BottomBar />
      <CookieBanner />
      <A11yWidget />
    </>
  )
}
