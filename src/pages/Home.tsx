import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BANNERS, EMPRESAS_RESUMO, TOP_TAREFAS, findPage, noticias } from '../data/site'
import { Icon } from '../components/Icon'

const CANAL: Record<string, string> = {
  '/servicos/segunda-via': 'Pelo WhatsApp ou Discoprel',
  '/servicos/informar-leitura': 'Do dia 1 ao 17 do mês',
  '/servicos/nova-ligacao': 'Pessoa física ou jurídica',
  '/servicos/falta-de-energia': 'Ligue 116, 24 horas',
  '/servicos/atualizacao-cadastral': 'Dados e vencimento',
  '/servicos/projetos-particulares': 'Área do responsável técnico',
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
  return (
    <section className="banner" aria-roledescription="carrossel" aria-label="Destaques" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <a href={b.href} target="_blank" rel="noreferrer"><img src={b.src} alt={b.alt} /></a>
      <button className="arrow prev" aria-label="Destaque anterior" onClick={() => setI((i - 1 + BANNERS.length) % BANNERS.length)}><Icon name="esquerda" /></button>
      <button className="arrow next" aria-label="Próximo destaque" onClick={() => setI((i + 1) % BANNERS.length)}><Icon name="direita" /></button>
      <div className="dots">{BANNERS.map((x, k) => <button key={x.src} aria-label={`Destaque ${k + 1}`} aria-pressed={k === i} onClick={() => setI(k)} />)}</div>
    </section>
  )
}

export function Home() {
  const [aba, setAba] = useState<'Notícia' | 'Coprel TV'>('Notícia')
  const tarefas = TOP_TAREFAS.map((p) => findPage(p)!)
  const atalhos = [
    { t: 'Desligamentos programados', d: 'Agenda por município', to: '/servicos/desligamentos-programados' },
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

      <section className="pv" aria-labelledby="h-pv">
        <div className="wrap">
          <div className="split" style={{ marginBottom: 0 }}>
            <h2 id="h-pv">Para você</h2>
            <Link to="/servicos" className="btn btn-lime">Veja todos os serviços</Link>
          </div>
          <div className="pv-grid">
            {tarefas.map((t) => (
              <Link key={t.path} to={t.path} className="pv-item">
                <span className="icon-box"><Icon name={t.icon!} /></span>
                <strong>{t.title}</strong>
                <small>{CANAL[t.path]}</small>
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
          <div className="grid" style={{ ['--min' as string]: '230px' }}>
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
          <div className="grid" role="tabpanel" style={{ ['--min' as string]: '260px' }}>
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
          <div className="grid" style={{ ['--min' as string]: '220px', marginTop: 22 }}>
            {atalhos.map((a) => <Link key={a.to} to={a.to} className="card"><h3>{a.t}</h3><p>{a.d}</p></Link>)}
          </div>
        </div>
      </section>

      <section className="section soft" aria-labelledby="h-com">
        <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'center' }}>
          <div style={{ flex: '1 1 380px' }}>
            <div className="eyebrow">Comunidade</div>
            <h2 id="h-com" style={{ marginTop: 8 }}>Programas que fazem a diferença</h2>
            <p className="lead">Fundo Mais Energia, Energia Forte no Campo, Auxílio Pecúlio, Coprel na Escola e Coprel Ecologia.</p>
            <p style={{ marginTop: 18 }}><Link to="/comunidade" className="btn btn-primary">Conhecer os programas</Link></p>
          </div>
          <div style={{ flex: '1 1 420px' }} className="stats">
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
