import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { BANNERS, EMPRESAS_RESUMO, EMPRESA_ATALHOS, SERVICE_GROUPS_INFO, TOP_TAREFAS, findPage, noticias } from '../data/site'

const slugify = (x: string) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
import { Icon } from '../components/Icon'

const CANAL: Record<string, string> = {
  '/servicos/segunda-via': 'Pelo WhatsApp ou Discoprel',
  '/servicos/informar-leitura': 'Do dia 1 ao 17 do mês',
  '/servicos/nova-ligacao': 'Pessoa física ou jurídica',
  '/servicos/falta-de-energia': 'Ligue 116, 24 horas',
  '/servicos/atualizacao-cadastral': 'Dados e vencimento',
  '/servicos/desligamentos-programados': 'Agenda por município',
}

function Banner() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setI((x) => (x + 1) % BANNERS.length), 6000)
    return () => clearInterval(t)
  }, [paused])
  const b = BANNERS[i]
  const x0 = useRef<number | null>(null)
  const go = (d: number) => setI((v) => (v + d + BANNERS.length) % BANNERS.length)
  return (
    <section className="banner" aria-roledescription="carrossel" aria-label="Destaques" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { x0.current = e.touches[0].clientX; setPaused(true) }}
      onTouchEnd={(e) => { if (x0.current === null) return; const dx = e.changedTouches[0].clientX - x0.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); x0.current = null }}>
      <a href={b.href} target="_blank" rel="noreferrer"><img src={b.src} alt={b.alt} /></a>
      <button className="arrow prev" aria-label="Destaque anterior" onClick={() => setI((i - 1 + BANNERS.length) % BANNERS.length)}><Icon name="esquerda" /></button>
      <button className="arrow next" aria-label="Próximo destaque" onClick={() => setI((i + 1) % BANNERS.length)}><Icon name="direita" /></button>
      <div className="dots">{BANNERS.map((x, k) => <button key={x.src} aria-label={`Destaque ${k + 1}`} aria-pressed={k === i} onClick={() => setI(k)} />)}</div>
    </section>
  )
}

export function Home() {
  const [aba, setAba] = useState<'Notícia' | 'Coprel TV'>('Notícia')
  const [publico, setPublico] = useState<'voce' | 'empresa'>('voce')
  const tarefas = TOP_TAREFAS.map((p) => findPage(p)!)
  const atalhos = [
    { t: 'Geração distribuída', d: 'Conecte sua usina solar', to: '/servicos/geracao-distribuida' },
    { t: 'Brique Coprel', d: 'Anúncios de produtos e serviços', to: '/comunidade/brique' },
    { t: 'Fundo Mais Energia', d: 'Apoio para aumentos de carga', to: '/comunidade/fundo-mais-energia' },
    { t: 'Tarifa Social', d: 'Desconto automático pelo CadÚnico', to: '/servicos/tarifas/tarifa-social' },
  ]

  return (
    <>
      <h1 className="sr-only">Coprel Cooperativa de Energia</h1>
      <Banner />

      <div className="alert-bar" role="region" aria-label="Aviso operacional">
        <div className="wrap">
          <Icon name="alerta" size={18} />
          <span><strong>Desligamento programado</strong> em [município], [data], das [hora] às [hora].</span>
          <Link to="/servicos/desligamentos-programados">Ver agenda completa</Link>
        </div>
      </div>

      <section className="wrap" aria-labelledby="h-pv">
        <div className="hub-box">
          <h2 id="h-pv" className="sr-only">Resolva as questões do seu dia a dia</h2>
          <div className="tabs" role="tablist" aria-label="Público">
            <button role="tab" aria-selected={publico === 'voce'} onClick={() => setPublico('voce')}>Para você</button>
            <button role="tab" aria-selected={publico === 'empresa'} onClick={() => setPublico('empresa')}>Para sua empresa</button>
          </div>
          <div className="hub-grid" role="tabpanel">
            {publico === 'voce'
              ? tarefas.map((t) => (
                <Link key={t.path} to={t.path} className="hub-item">
                  <span className="icon-box" style={{ width: 40, height: 40 }}><Icon name={t.icon!} size={20} /></span>
                  <span>{t.title}<small style={{ display: 'block', marginTop: 4 }}>{CANAL[t.path]}</small></span>
                </Link>
              ))
              : EMPRESA_ATALHOS.slice(0, 6).map((a) => (
                <Link key={a.href} to={a.href} className="hub-item">
                  <span className="icon-box" style={{ width: 40, height: 40 }}><Icon name={a.icon} size={20} /></span>
                  <span>{a.title}<small style={{ display: 'block', marginTop: 4 }}>{a.desc}</small></span>
                </Link>
              ))}
            <Link to={publico === 'voce' ? '/servicos' : '/para-sua-empresa'} className="hub-item more"><Icon name="seta" />Ver outros serviços</Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="h-sit" style={{ paddingBottom: 24 }}>
        <div className="wrap">
          <h2 id="h-sit">O que está acontecendo?</h2>
          <div className="grid g2m" style={{ ['--min' as string]: '180px', marginTop: 20 }}>
            {SERVICE_GROUPS_INFO.map((g) => (
              <Link key={g.name} to={`/servicos#${slugify(g.name)}`} className="card" style={{ alignItems: 'flex-start' }}>
                <span className="icon-box"><Icon name={g.icon} /></span>
                <h3 style={{ fontSize: 18 }}>{g.name}</h3>
                <p style={{ fontSize: 14 }}>{g.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="h-emp">
        <div className="wrap">
          <div className="split">
            <div>
              <div className="eyebrow">Ecossistema Coprel</div>
              <h2 id="h-emp" style={{ marginTop: 8 }}>Cooperação que liga você ao futuro.</h2>
            </div>
            <p style={{ maxWidth: 440, color: 'var(--muted)' }}>Uma cooperativa com energia, soluções industriais e telecomunicações. Cada negócio tem a sua porta.</p>
          </div>
          <div className="grid hscroll" style={{ ['--min' as string]: '230px' }}>
            {EMPRESAS_RESUMO.map((e) => (
              <Link key={e.path} to={e.path} className="biz" style={{ borderTop: `5px solid ${e.cor}` }}>
                <span className="eyebrow" style={{ fontSize: 12, color: 'var(--muted)' }}>{e.publico}</span>
                <h3>{e.nome}</h3>
                <p>{e.desc}</p>
                <span className="go">Saiba mais <Icon name="seta" size={18} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft" aria-labelledby="h-news">
        <div className="wrap">
          <div className="split" style={{ alignItems: 'center' }}>
            <h2 id="h-news">Confira as novidades da Coprel</h2>
            <div className="tabs" role="tablist" aria-label="Tipo de conteúdo">
              {(['Notícia', 'Coprel TV'] as const).map((t) => (
                <button key={t} role="tab" aria-selected={aba === t} onClick={() => setAba(t)}>{t === 'Notícia' ? 'Notícias' : t}</button>
              ))}
            </div>
          </div>
          <div className="grid hscroll" role="tabpanel" style={{ ['--min' as string]: '260px' }}>
            {noticias.filter((n) => n.tipo === aba).slice(0, 4).map((n) => (
              <a key={n.slug} href={n.href} target="_blank" rel="noreferrer" className="card" style={{ padding: 14 }}>
                <div className="media">{n.thumb ? <img src={n.thumb} alt="" loading="lazy" /> : <span>[foto da notícia]</span>}</div>
                <div style={{ padding: '8px 6px 4px', display: 'grid', gap: 6 }}>
                  <span className="eyebrow" style={{ fontSize: 12 }}>{n.tag}</span>
                  <h3 style={{ fontSize: 17 }}>{n.titulo}</h3>
                </div>
              </a>
            ))}
          </div>
          <p style={{ marginTop: 20 }}><Link to="/noticias" className="btn btn-primary">Ver todas as notícias</Link></p>
        </div>
      </section>

      <section className="section" aria-labelledby="h-prec">
        <div className="wrap">
          <h2 id="h-prec">Do que você precisa?</h2>
          <div className="grid g2m" style={{ ['--min' as string]: '220px', marginTop: 22 }}>
            {atalhos.map((a) => <Link key={a.to} to={a.to} className="card"><h3>{a.t}</h3><p>{a.d}</p></Link>)}
          </div>
        </div>
      </section>

      <section className="section soft" aria-labelledby="h-com">
        <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'center' }}>
          <div style={{ flex: '1 1 300px' }}>
            <div className="eyebrow">Comunidade</div>
            <h2 id="h-com" style={{ marginTop: 8 }}>Programas que fazem a diferença</h2>
            <p className="lead">Fundo Mais Energia, Energia Forte no Campo, Auxílio Pecúlio, Coprel na Escola e Coprel Ecologia.</p>
            <p style={{ marginTop: 18 }}><Link to="/comunidade" className="btn btn-primary">Conhecer os programas</Link></p>
          </div>
          <div style={{ flex: '1 1 420px' }} className="stats stats-2">
            <div className="stat"><b>2 mil+</b><span>famílias no Fundo Mais Energia</span></div>
            <div className="stat"><b>550 km</b><span>de rede trifásica no campo</span></div>
            <div className="stat"><b>80 mil+</b><span>crianças no Coprel na Escola</span></div>
            <div className="stat"><b>655 mil</b><span>mudas plantadas</span></div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="h-cast">
        <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div className="eyebrow">CoprelCast</div>
            <h2 id="h-cast" style={{ marginTop: 8 }}>Ouça o podcast da Coprel</h2>
          </div>
          <div className="row" style={{ gap: 10 }}>
            <a className="btn btn-lime" href="https://open.spotify.com/search/coprelcast" target="_blank" rel="noreferrer">Ouvir no Spotify</a>
            <Link className="btn btn-secondary" to="/comunidade/seguranca-e-uso-consciente">Dicas de segurança</Link>
          </div>
        </div>
      </section>
    </>
  )
}
