import { useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { CONTATOS, EMPRESAS_RESUMO, EMPRESA_ATALHOS, PRESENCIAL, SECTION_BG, SECTIONS, SERVICE_GROUPS_INFO, allPages, cooperativa, comunidade, noticias } from '../data/site'
import type { Page, SectionId } from '../data/types'
import { Blocks } from '../components/Blocks'
import { Icon } from '../components/Icon'
import { SmartLink } from '../components/Layout'

const SECTION_LABEL: Record<SectionId, { label: string; path: string }> = {
  servicos: { label: 'Serviços', path: '/servicos' },
  empresas: { label: 'Nossas empresas', path: '/empresas' },
  cooperativa: { label: 'A Cooperativa', path: '/cooperativa' },
  comunidade: { label: 'Comunidade', path: '/comunidade' },
  noticias: { label: 'Notícias', path: '/noticias' },
  atendimento: { label: 'Atendimento', path: '/atendimento' },
  institucional: { label: 'Institucional', path: '/' },
}

export function Crumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Você está em">
      <ol>
        <li><Link to="/">Início</Link></li>
        {items.map((c, i) => <li key={i}>{c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>)}
      </ol>
    </nav>
  )
}

function Head({ title, summary, crumbs, eyebrow, tags, hero, icon }: { title: string; summary: string; crumbs: { label: string; to?: string }[]; eyebrow?: string; tags?: React.ReactNode; hero?: string; icon?: string }) {
  return (
    <div className={`phead ${hero ? 'has-bg' : 'svc'}`} style={hero ? { backgroundImage: `linear-gradient(90deg, rgba(27,20,100,.96) 0%, rgba(27,20,100,.82) 45%, rgba(27,20,100,.35) 100%), url("${hero}")` } : undefined}>
      <div className="wrap">
        <Crumbs items={crumbs} />
        <div className="inner">
          <div>
            {eyebrow && <div className="eyebrow">{eyebrow}</div>}
            {icon ? <h1 className="title-pill"><span className="icon-box"><Icon name={icon} size={28} /></span>{title}</h1> : <h1>{title}</h1>}
            <p className="lead">{summary}</p>
            {tags && <div className="row" style={{ marginTop: 14, gap: 8 }}>{tags}</div>}
          </div>
        </div>
      </div>
    </div>
  )
}

export function PageView({ page }: { page: Page }) {
  const sec = SECTION_LABEL[page.section]
  const crumbs = [
    ...(page.section !== 'institucional' ? [{ label: sec.label, to: sec.path }] : []),
    ...(page.group ? [{ label: page.group, to: `/servicos#${slug(page.group)}` }] : []),
    { label: page.title },
  ]
  const related = allPages.filter((p) => p !== page && ((page.group && p.group === page.group) || (!page.group && p.section === page.section))).slice(0, 5)
  return (
    <>
      <Head title={page.title} summary={page.summary} crumbs={crumbs} eyebrow={page.group ?? sec.label}
        tags={page.isNew ? <span className="tag">Página nova na proposta</span> : undefined} hero={page.hero} icon={page.kind === 'service' || page.section === 'servicos' ? page.icon : undefined} />
      <div className="wrap page-body">
        <Blocks blocks={page.blocks} />
        <aside className="aside" aria-label="Informações complementares">
          {page.kind === 'service' && (
            <div className="box box-help">
              <h2>Precisa de ajuda?</h2>
              <p style={{ fontSize: 15 }}>Emergência: <a href="tel:116">116</a> (24h)<br />WhatsApp: <a href={CONTATOS.whatsappLink}>{CONTATOS.whatsapp}</a><br /><Link to="/atendimento">Todos os canais</Link></p>
            </div>
          )}
          {related.length > 0 && (
            <div className="box">
              <h2>Relacionados</h2>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 8, fontSize: 15 }}>
                {related.map((r) => <li key={r.path}><Link to={r.path}>{r.title}</Link></li>)}
              </ul>
            </div>
          )}
          {page.compliance && <div className="compl"><strong>Conformidade:</strong> {page.compliance}</div>}
          {page.legacy && (
            <div className="box legacy">
              <h2>Substitui no site atual</h2>
              <div style={{ display: 'grid', gap: 6 }}>{page.legacy.map((l) => <code key={l}>{l}</code>)}</div>
            </div>
          )}
        </aside>
      </div>
    </>
  )
}

export const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export function ServicosHub() {
  const [q, setQ] = useState('')
  const norm = (x: string) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  return (
    <>
      <Head title="Serviços" summary="Resolva as questões do seu dia a dia. Os serviços estão organizados pela situação que você está vivendo." crumbs={[{ label: 'Serviços' }]} />
      <div className="wrap" style={{ padding: '36px 24px 72px', display: 'grid', gap: 36 }}>
        <div className="search" style={{ maxWidth: 560 }}>
          <label htmlFor="fs" className="sr-only">Filtrar serviços</label>
          <input id="fs" type="search" placeholder="Filtrar serviços: ex. fatura, mudança, solar" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        {SERVICE_GROUPS_INFO.map((g) => {
          const items = g.paths.map((path) => allPages.find((p) => p.path === path)!).filter((p) => p && (!q || norm(p.title + ' ' + p.summary + ' ' + g.name).includes(norm(q))))
          if (!items.length) return null
          return (
            <section key={g.name} id={slug(g.name)} className="grp" aria-labelledby={`g-${slug(g.name)}`}>
              <div className="grp-h"><span className="icon-box"><Icon name={g.icon} /></span><div><h2 id={`g-${slug(g.name)}`} style={{ fontSize: 26 }}>{g.name}</h2><p>{g.desc}</p></div></div>
              <div className="grid" style={{ ['--min' as string]: '280px', gap: 10 }}>
                {items.map((p) => (
                  <Link key={p.path} to={p.path} className="svc-link">
                    <span>{p.title} {p.isNew && <span className="tag">Novo</span>}<small>{p.summary}</small></span>
                    <Icon name="direita" size={20} />
                  </Link>
                ))}
              </div>
            </section>
          )
        })}
        <section className="cta" aria-labelledby="h-emp-cta">
          <h2 id="h-emp-cta">É empresa ou indústria?</h2>
          <p>Mercado livre de energia, Grupo A, operação e manutenção de usinas e homologação de fornecedores.</p>
          <div className="btns"><Link to="/para-sua-empresa" className="btn btn-lime">Ver serviços para empresas</Link></div>
        </section>
      </div>
    </>
  )
}

export function ParaSuaEmpresa() {
  return (
    <>
      <Head title="Para sua empresa" summary="Energia, operação e manutenção, mercado livre e conexão para empresas, indústrias e produtores rurais de maior porte." crumbs={[{ label: 'Para sua empresa' }]} hero={SECTION_BG.empresas} />
      <div className="wrap" style={{ padding: '40px 24px 72px', display: 'grid', gap: 40 }}>
        <div className="grid" style={{ ['--min' as string]: '260px' }}>
          {EMPRESA_ATALHOS.map((a) => (
            <SmartLink key={a.href} href={a.href} className="card" >
              <span className="icon-box"><Icon name={a.icon} /></span>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
            </SmartLink>
          ))}
        </div>
        <section className="cta">
          <h2>Atendimento para empresas</h2>
          <p>Para ligação nova, aumento de carga e contratos do Grupo A, fale com o Discoprel ou com o comercial.</p>
          <div className="btns">
            <a className="btn btn-lime" href={CONTATOS.whatsappLink}>WhatsApp 0800 701 3196</a>
            <Link className="btn btn-ghost-light" to="/servicos/nova-ligacao">Ligação nova (PJ)</Link>
            <a className="btn btn-ghost-light" href="mailto:comercial@coprel.com.br">comercial@coprel.com.br</a>
          </div>
        </section>
      </div>
    </>
  )
}

export function EmpresasHub() {
  return (
    <>
      <Head title="Nossas empresas" summary="Energia, Soluções e Telecom: a Coprel é uma cooperativa com várias frentes de negócio. Escolha a que você procura." crumbs={[{ label: 'Nossas empresas' }]} hero={SECTION_BG.empresas} />
      <div className="wrap" style={{ padding: '40px 24px 72px' }}>
        <div className="grid" style={{ ['--min' as string]: '300px' }}>
          {EMPRESAS_RESUMO.map((e) => (
            <Link key={e.path} to={e.path} className="card" style={{ borderTop: `5px solid ${e.cor}`, minHeight: 200 }}>
              <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--muted)' }}>{e.publico}</span>
              <h3 style={{ fontSize: 22 }}>{e.nome}</h3>
              <p>{e.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}

export function ListHub({ id }: { id: 'cooperativa' | 'comunidade' }) {
  const list = id === 'cooperativa' ? cooperativa : comunidade
  const s = SECTIONS.find((x) => x.id === id)!
  return (
    <>
      <Head title={s.label} summary={s.desc + '.'} crumbs={[{ label: s.label }]} hero={SECTION_BG[id]} />
      <div className="wrap" style={{ padding: '40px 24px 72px' }}>
        <div className="grid" style={{ ['--min' as string]: '260px' }}>
          {list.map((p) => <Link key={p.path} to={p.path} className="card"><h3>{p.title} {p.isNew && <span className="tag">Novo</span>}</h3><p>{p.summary}</p></Link>)}
        </div>
      </div>
    </>
  )
}

export function Noticias() {
  const [f, setF] = useState<'Tudo' | 'Notícia' | 'Coprel TV' | 'CoprelCast'>('Tudo')
  return (
    <>
      <Head title="Notícias" summary="Coprel Notícias, Coprel TV, CoprelCast e informativos em um só lugar." crumbs={[{ label: 'Notícias' }]} hero={SECTION_BG.noticias} />
      <div className="wrap" style={{ padding: '32px 24px 72px' }}>
        <div className="tabs" role="tablist" aria-label="Filtrar conteúdo" style={{ marginBottom: 24 }}>
          {(['Tudo', 'Notícia', 'Coprel TV', 'CoprelCast'] as const).map((t) => <button key={t} role="tab" aria-selected={f === t} onClick={() => setF(t)}>{t === 'Notícia' ? 'Notícias' : t}</button>)}
        </div>
        <div className="grid" style={{ ['--min' as string]: '270px' }}>
          {noticias.filter((n) => f === 'Tudo' || n.tipo === f).map((n) => (
            <a key={n.slug} href={n.href} target="_blank" rel="noreferrer" className="card" style={{ padding: 14 }}>
              <div className="media">{n.thumb ? <img src={n.thumb} alt="" loading="lazy" /> : <span>[{n.tipo === 'CoprelCast' ? 'Player Spotify' : 'foto da notícia'}]</span>}</div>
              <div style={{ padding: '8px 6px 4px', display: 'grid', gap: 6 }}>
                <span className="eyebrow" style={{ fontSize: 12 }}>{n.tipo} · {n.tag}</span>
                <h2 style={{ fontSize: 18 }}>{n.titulo}</h2>
              </div>
            </a>
          ))}
        </div>
        <p style={{ marginTop: 24 }}><Link to="/noticias/informativos">Informativo impresso e de rádio</Link></p>
      </div>
    </>
  )
}

export function Busca() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  const res = useMemo(() => {
    if (!q.trim()) return []
    const words = norm(q).split(/\s+/).filter(Boolean)
    const syn: Record<string, string> = { luz: 'energia', conta: 'fatura', boleto: 'fatura', solar: 'geracao', placa: 'geracao' }
    return allPages.filter((p) => {
      const hay = norm(`${p.title} ${p.summary} ${p.group ?? ''}`)
      return words.every((w) => hay.includes(w) || (syn[w] && hay.includes(syn[w])))
    })
  }, [q])
  return (
    <>
      <Head title="Buscar no site" summary="Procure por serviço, assunto ou palavra-chave." crumbs={[{ label: 'Busca' }]} hero={SECTION_BG.atendimento} />
      <div className="wrap" style={{ padding: '32px 24px 72px', maxWidth: 900 }}>
        <form className="search" role="search" style={{ marginTop: 0 }} onSubmit={(e) => { e.preventDefault(); const v = new FormData(e.currentTarget).get('q'); setParams({ q: String(v ?? '') }) }}>
          <label htmlFor="q" className="sr-only">Termo de busca</label>
          <input id="q" name="q" type="search" defaultValue={q} placeholder="Ex.: 2ª via, solar, poda" />
          <button className="btn btn-primary" type="submit">Buscar</button>
        </form>
        {q && <p role="status" style={{ marginTop: 20, color: 'var(--muted)' }}>{res.length} resultado(s) para “{q}”</p>}
        <div style={{ display: 'grid', gap: 12, marginTop: 16 }}>
          {res.map((p) => <Link key={p.path} to={p.path} className="card"><span className="eyebrow" style={{ fontSize: 12 }}>{p.group ?? SECTION_LABEL[p.section].label}</span><h3>{p.title}</h3><p>{p.summary}</p></Link>)}
        </div>
      </div>
    </>
  )
}

export function MapaDoSite() {
  const hubs: Page[] = [
    { path: '/servicos', title: 'Serviços (central)', section: 'servicos', summary: '', kind: 'hub', blocks: [], legacy: ['coprel.com.br/energia/servicos-ao-cliente'] },
    { path: '/noticias', title: 'Notícias', section: 'noticias', summary: '', kind: 'hub', blocks: [], legacy: ['coprel.com.br/blog', 'coprel.com.br/noticias-coprel', 'coprel.com.br/coprelcast'] },
  ]
  const rows = [...hubs, ...allPages.filter((p) => p.path !== '/noticias' && (p.legacy?.length || p.isNew))]
  const total = allPages.length
  return (
    <>
      <Head title="Mapa do site e de-para das URLs" summary={`Todas as ${total} páginas da proposta, com a URL nova e as páginas atuais que ela substitui. Serve de base para os redirecionamentos 301.`} crumbs={[{ label: 'Mapa do site' }]} hero={SECTION_BG.institucional} />
      <div className="wrap" style={{ padding: '32px 24px 72px' }}>
        <div className="tbl-wrap">
          <table>
            <caption className="sr-only">De-para de URLs</caption>
            <thead><tr><th scope="col">Seção</th><th scope="col">Página nova</th><th scope="col">URL nova</th><th scope="col">Substitui (site atual)</th></tr></thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.path}>
                  <td>{SECTION_LABEL[p.section].label}</td>
                  <th scope="row" style={{ background: 'none', fontWeight: 600, whiteSpace: 'normal' }}><Link to={p.path}>{p.title}</Link></th>
                  <td><code style={{ fontSize: 13 }}>{p.path}</code></td>
                  <td className="legacy">{p.isNew && !p.legacy?.length ? <span className="tag">Página nova</span> : <div style={{ display: 'grid', gap: 4 }}>{p.legacy!.map((l) => <code key={l}>{l}</code>)}</div>}{p.isNew && p.legacy?.length ? <div style={{ marginTop: 6 }}><span className="tag">Reformulada</span></div> : null}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export function NotFound() {
  const { pathname } = useLocation()
  return (
    <div className="wrap" style={{ padding: '80px 24px' }}>
      <h1>Página não encontrada</h1>
      <p className="lead">O endereço <code>{pathname}</code> não existe nesta proposta.</p>
      <p style={{ marginTop: 20 }}><Link to="/" className="btn btn-primary">Voltar ao início</Link> <Link to="/busca" className="btn btn-secondary">Buscar</Link></p>
    </div>
  )
}

const SINDICATOS = ['Água Santa', 'Alto Alegre', 'Boa Vista do Cadeado', 'Boa Vista do Incra', 'Camargo', 'Campos Borges', 'Caseiros', 'Charrua', 'Ciríaco', 'Colorado', 'Condor', 'Cruz Alta', 'David Canabarro', 'Ernestina', 'Espumoso', 'Fortaleza dos Valos', 'Ibiaçá', 'Ibiraiaras', 'Ibirapuitã', 'Ibirubá', 'Jacuizinho', 'Jari', 'Jóia', 'Lagoão', 'Marau', 'Montauri', 'Muliterno', 'Não-Me-Toque', 'Panambi', 'Passo Fundo', 'Pejuçara', 'Pontão', 'Quinze de Novembro', 'Ronda Alta', 'Saldanha Marinho', 'Salto do Jacuí', 'Santa Bárbara do Sul', 'Santo Antônio do Palma', 'Selbach', 'Sertão', 'Soledade', 'Tapejara', 'Tapera', 'Tunas', 'Tupanciretã', 'Vanini', 'Victor Graeff', 'Vila Lângaro', 'Vila Maria']

const CORRESP: string[][] = [
  ['Ibirubá', 'Sicredi Ibirubá', 'Av. Sete de Setembro, 925, Centro'],
  ['Ibirubá', 'Lotérica Sorte Sua', 'Rua General Osório, 1055'],
  ['Ibirubá', 'Lotérica Minha Sorte', 'R. General Osório, 1290, Centro'],
  ['Cruz Alta', 'Organizações Lotéricas Tupy', 'R. Presidente Vargas, 739, Centro'],
  ['Espumoso', 'Sicredi Espumoso', 'Av. Ângelo Macalós, 383, Centro'],
  ['Marau', 'Sicredi Marau', 'Av. Júlio Borella, 948, Centro'],
  ['Não-Me-Toque', 'Sicredi Não-Me-Toque', 'Av. Alto Jacuí, 528, Sala 1, Centro'],
  ['Panambi', 'Sicredi Panambi', 'R. Barão do Rio Branco, 1123, Centro'],
  ['Passo Fundo', 'Sicredi Passo Fundo', 'R. General Neto, 150, Centro'],
  ['Passo Fundo', 'Cresol Passo Fundo', 'Rua Coronel Chicuta, 575, Sala 201'],
  ['Soledade', 'Sicredi Soledade', 'Largo da Matriz, 33, Centro'],
  ['Tapejara', 'Sicredi de Tapejara', 'R. do Comércio, 1101, Centro'],
  ['Tupanciretã', 'Sicredi Tupanciretã', 'Av. Padre Roque Gonzales, s/n, Centro'],
]

export function Locais() {
  const [q, setQ] = useState('')
  const [aba, setAba] = useState<'presencial' | 'correspondentes' | 'sindicatos'>('presencial')
  const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const f = (rows: string[][]) => rows.filter((r) => !q || norm(r[0]).includes(norm(q)))
  return (
    <>
      <Head title="Locais de atendimento" summary="Sede da Coprel, sindicatos parceiros e correspondentes bancários para pagar a fatura." crumbs={[{ label: 'Atendimento', to: '/atendimento' }, { label: 'Locais de atendimento' }]} eyebrow="Atendimento" hero={SECTION_BG.atendimento} />
      <div className="wrap page-body" style={{ gridTemplateColumns: '1fr' }}>
        <div className="blocks">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="tabs" role="tablist" aria-label="Tipo de local">
              <button role="tab" aria-selected={aba === 'presencial'} onClick={() => setAba('presencial')}>Atendimento presencial</button>
              <button role="tab" aria-selected={aba === 'correspondentes'} onClick={() => setAba('correspondentes')}>Onde pagar a fatura</button>
              <button role="tab" aria-selected={aba === 'sindicatos'} onClick={() => setAba('sindicatos')}>Sindicatos parceiros</button>
            </div>
            <div className="search" style={{ flex: '0 1 340px' }}>
              <label htmlFor="cid" className="sr-only">Filtrar por município</label>
              <input id="cid" type="search" placeholder="Filtrar por município" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
          </div>
          {aba === 'presencial' && (
            <section>
              <h2>Atendimento presencial</h2>
              <p style={{ marginTop: 8 }}>Transferência de titularidade, Auxílio Pecúlio e outros serviços. STR: Sindicato dos Trabalhadores Rurais.</p>
              <div className="tbl-wrap"><table><thead><tr><th scope="col">Município</th><th scope="col">Local</th><th scope="col">Endereço</th><th scope="col">Telefone</th><th scope="col">Horário</th></tr></thead>
                <tbody>{f(PRESENCIAL).map((r, i) => <tr key={i}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td>[horário]</td></tr>)}</tbody></table></div>
              <p className="note">Proposta: incluir o horário de cada local (exigência da REN 1.000) e um mapa.</p>
            </section>
          )}
          {aba === 'correspondentes' && (
            <section>
              <h2>Onde pagar a fatura</h2>
              <p style={{ marginTop: 8 }}>Agências Sicredi, Cresol, Banrisul e Bradesco, lotéricas, farmácias e comércios parceiros em mais de 90 municípios. Exemplos:</p>
              <div className="tbl-wrap"><table><thead><tr><th scope="col">Município</th><th scope="col">Correspondente</th><th scope="col">Endereço</th></tr></thead>
                <tbody>{f(CORRESP).map((r, i) => <tr key={i}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table></div>
              <p className="note">Na versão final entra a lista completa (cerca de 190 locais) do site atual.</p>
            </section>
          )}
          {aba === 'sindicatos' && (
            <section>
              <h2>Sindicatos parceiros</h2>
              <p style={{ marginTop: 8 }}>A parceria com os Sindicatos dos Trabalhadores Rurais e Sindicatos Rurais deixa a Coprel mais perto de você. Escolha o mais próximo.</p>
              <ul className="ul" style={{ columns: '3 200px', display: 'block' }}>{SINDICATOS.filter((c) => !q || norm(c).includes(norm(q))).map((c) => <li key={c} style={{ breakInside: 'avoid', marginBottom: 8 }}>{c}</li>)}</ul>
            </section>
          )}
        </div>
      </div>
    </>
  )
}
