import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { EMPRESAS_RESUMO, TOP_TAREFAS, comunidade, findPage, noticias } from '../data/site'
import { Icon } from '../components/Icon'

const CANAL: Record<string, string> = {
  '/servicos/segunda-via': 'Discoprel ou WhatsApp',
  '/servicos/falta-de-energia': 'Ligue 116, 24h',
  '/servicos/informar-leitura': 'Envie a foto do medidor',
  '/servicos/nova-ligacao': 'Pessoa física ou jurídica',
  '/servicos/desligamentos-programados': 'Agenda por cidade',
  '/servicos/atualizacao-cadastral': 'Dados e contato',
}

export function Home() {
  const [q, setQ] = useState('')
  const [aba, setAba] = useState<'Notícia' | 'Coprel TV' | 'CoprelCast'>('Notícia')
  const nav = useNavigate()
  const tarefas = TOP_TAREFAS.map((p) => findPage(p)!)
  const progs = comunidade.slice(0, 4)

  return (
    <>
      <div className="alert-bar" role="region" aria-label="Aviso operacional">
        <div className="wrap">
          <Icon name="alerta" size={18} />
          <span><strong>Desligamento programado</strong> em [CIDADE], [DATA] das [HORA] às [HORA].</span>
          <Link to="/servicos/desligamentos-programados">Ver agenda completa</Link>
        </div>
      </div>

      <section className="hero" aria-labelledby="h-hero">
        <div className="wrap">
          <h1 id="h-hero" style={{ maxWidth: 760 }}>Olá, cooperante. O que você precisa hoje?</h1>
          <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); nav(`/busca?q=${encodeURIComponent(q)}`) }}>
            <label htmlFor="busca-home" className="sr-only">Buscar no site</label>
            <input id="busca-home" type="search" placeholder="Ex.: 2ª via, falta de luz, nova ligação" value={q} onChange={(e) => setQ(e.target.value)} />
            <button className="btn btn-primary" type="submit" style={{ minHeight: 54 }}>Buscar</button>
          </form>
          <div className="grid" style={{ ['--min' as string]: '150px', marginTop: 32 }}>
            {tarefas.map((t) => (
              <Link key={t.path} to={t.path} className="card" style={{ minHeight: 140 }}>
                <span className="icon-box"><Icon name={t.icon!} /></span>
                <h3 style={{ fontSize: 16, marginTop: 6 }}>{t.title}</h3>
                <p style={{ fontSize: 13, marginTop: -4 }}>{CANAL[t.path]}</p>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: 18 }}><Link to="/servicos" style={{ fontWeight: 600 }}>Ver todos os serviços <Icon name="seta" size={16} /></Link></p>
        </div>
      </section>

      <section className="section" aria-labelledby="h-emp">
        <div className="wrap">
          <div className="split">
            <div>
              <div className="eyebrow">Ecossistema Coprel</div>
              <h2 id="h-emp" style={{ marginTop: 8 }}>Uma cooperativa, cinco frentes de negócio</h2>
            </div>
            <p style={{ maxWidth: 420, color: 'var(--muted)' }}>Cada empresa tem uma porta clara. Aqui você entende o que cada uma faz e segue direto para ela.</p>
          </div>
          <div className="grid" style={{ ['--min' as string]: '210px' }}>
            {EMPRESAS_RESUMO.map((e) => (
              <Link key={e.path} to={e.path} className="card" style={{ minHeight: 230 }}>
                <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--muted)' }}>{e.publico}</span>
                <h3 style={{ fontSize: 21 }}>{e.nome}</h3>
                <p style={{ flex: 1 }}>{e.desc}</p>
                <span style={{ borderTop: `3px solid ${e.cor}`, paddingTop: 12, fontWeight: 600, color: 'var(--navy)', display: 'flex', justifyContent: 'space-between' }}>Saiba mais <Icon name="seta" size={18} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark" aria-labelledby="h-coop">
        <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: 48, alignItems: 'center' }}>
          <div style={{ flex: '1 1 420px' }}>
            <div className="eyebrow" style={{ color: '#8FD686' }}>A Cooperativa</div>
            <h2 id="h-coop" style={{ marginTop: 8 }}>Cooperação que liga você ao futuro.</h2>
            <p style={{ color: '#D3DFEB', fontSize: 17, marginTop: 14, maxWidth: 520 }}>Conheça a nossa história, quem conduz a cooperativa e como prestamos contas aos cooperantes.</p>
            <div className="row" style={{ marginTop: 22, gap: 10 }}>
              <Link to="/cooperativa/nossa-historia" className="btn btn-light">Nossa história</Link>
              <Link to="/cooperativa/governanca" className="btn btn-ghost-light">Governança</Link>
              <Link to="/cooperativa/transparencia" className="btn btn-ghost-light">Transparência</Link>
            </div>
          </div>
          <div style={{ flex: '1 1 420px', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 14 }}>
            {['cooperantes', 'municípios atendidos', 'anos de história', 'km de rede'].map((l) => (
              <div key={l} className="stat"><b>[Nº]</b><span style={{ color: '#D3DFEB', fontSize: 14 }}>{l}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="h-news">
        <div className="wrap">
          <div className="split" style={{ alignItems: 'center' }}>
            <h2 id="h-news">Fique por dentro</h2>
            <div className="tabs" role="tablist" aria-label="Tipo de conteúdo">
              {(['Notícia', 'Coprel TV', 'CoprelCast'] as const).map((t) => (
                <button key={t} role="tab" aria-selected={aba === t} onClick={() => setAba(t)}>{t === 'Notícia' ? 'Notícias' : t}</button>
              ))}
            </div>
          </div>
          <div className="grid" role="tabpanel" style={{ ['--min' as string]: '260px' }}>
            {noticias.filter((n) => n.tipo === aba).slice(0, 3).map((n) => (
              <Link key={n.slug} to="/noticias" className="card" style={{ padding: 14 }}>
                <div className="media">[{n.tipo === 'Notícia' ? 'Foto' : n.tipo === 'Coprel TV' ? 'Vídeo' : 'Player Spotify'}]</div>
                <div style={{ padding: '8px 6px 4px' }}>
                  <span className="eyebrow" style={{ fontSize: 12 }}>{n.tag}</span>
                  <h3 style={{ marginTop: 6 }}>{n.titulo}</h3>
                </div>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: 18 }}><Link to="/noticias" style={{ fontWeight: 600 }}>Ver tudo <Icon name="seta" size={16} /></Link></p>
        </div>
      </section>

      <section className="section soft" aria-labelledby="h-com">
        <div className="wrap">
          <h2 id="h-com">Comunidade e programas</h2>
          <div className="grid" style={{ ['--min' as string]: '220px', marginTop: 22 }}>
            {progs.map((p) => <Link key={p.path} to={p.path} className="card"><h3>{p.title}</h3><p>{p.summary}</p></Link>)}
          </div>
        </div>
      </section>
    </>
  )
}
