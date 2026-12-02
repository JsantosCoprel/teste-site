import { useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { CONTATOS, EMPRESAS_RESUMO, SECTIONS, SERVICE_GROUPS, allPages, cooperativa, comunidade, noticias } from '../data/site'
import type { Page, SectionId } from '../data/types'
import { Blocks } from '../components/Blocks'
import { Icon } from '../components/Icon'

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

function Head({ title, summary, crumbs, eyebrow, tags }: { title: string; summary: string; crumbs: { label: string; to?: string }[]; eyebrow?: string; tags?: React.ReactNode }) {
  return (
    <div className="soft">
      <div className="wrap">
        <Crumbs items={crumbs} />
        <div className="page-head" style={{ borderBottom: 0 }}>
          {eyebrow && <div className="eyebrow">{eyebrow}</div>}
          <h1 style={{ marginTop: eyebrow ? 8 : 0 }}>{title}</h1>
          <p className="lead">{summary}</p>
          {tags && <div className="row" style={{ marginTop: 14, gap: 8 }}>{tags}</div>}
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
        tags={page.isNew ? <span className="tag tag-new">Página nova na proposta</span> : undefined} />
      <div className="wrap page-body">
        <Blocks blocks={page.blocks} />
        <aside className="aside" aria-label="Informações complementares">
          {page.kind === 'service' && (
            <div className="box">
              <h2>Precisa de ajuda?</h2>
              <p style={{ fontSize: 14, color: 'var(--muted)' }}>Emergência: <a href="tel:116">116</a> (24h)<br />WhatsApp: <a href={CONTATOS.whatsappLink}>{CONTATOS.whatsapp}</a><br /><Link to="/atendimento">Todos os canais</Link></p>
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
  return (
    <>
      <Head title="Serviços" summary="Tudo o que o cooperante resolve com a Coprel, organizado por assunto." crumbs={[{ label: 'Serviços' }]} />
      <div className="wrap" style={{ padding: '40px 24px 72px', display: 'grid', gap: 48 }}>
        {SERVICE_GROUPS.map((g) => (
          <section key={g} id={slug(g)} aria-labelledby={`g-${slug(g)}`}>
            <h2 id={`g-${slug(g)}`} style={{ fontSize: 24, marginBottom: 16 }}>{g}</h2>
            <div className="grid" style={{ ['--min' as string]: '260px' }}>
              {allPages.filter((p) => p.group === g).map((p) => (
                <Link key={p.path} to={p.path} className="card" style={{ flexDirection: 'row', gap: 14, alignItems: 'flex-start' }}>
                  <span className="icon-box"><Icon name={p.icon ?? 'doc'} /></span>
                  <span style={{ display: 'grid', gap: 4 }}>
                    <h3 style={{ fontSize: 17 }}>{p.title} {p.isNew && <span className="tag tag-new" style={{ verticalAlign: 'middle' }}>Novo</span>}</h3>
                    <p style={{ fontSize: 14 }}>{p.summary}</p>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  )
}

export function EmpresasHub() {
  return (
    <>
      <Head title="Nossas empresas" summary="A Coprel é uma cooperativa com cinco frentes de negócio. Escolha a que você procura." crumbs={[{ label: 'Nossas empresas' }]} />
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
      <Head title={s.label} summary={s.desc + '.'} crumbs={[{ label: s.label }]} />
      <div className="wrap" style={{ padding: '40px 24px 72px' }}>
        <div className="grid" style={{ ['--min' as string]: '260px' }}>
          {list.map((p) => <Link key={p.path} to={p.path} className="card"><h3>{p.title} {p.isNew && <span className="tag tag-new">Novo</span>}</h3><p>{p.summary}</p></Link>)}
        </div>
      </div>
    </>
  )
}

export function Noticias() {
  const [f, setF] = useState<'Tudo' | 'Notícia' | 'Coprel TV' | 'CoprelCast'>('Tudo')
  return (
    <>
      <Head title="Notícias" summary="Coprel Notícias, Coprel TV, CoprelCast e informativos em um só lugar." crumbs={[{ label: 'Notícias' }]} />
      <div className="wrap" style={{ padding: '32px 24px 72px' }}>
        <div className="tabs" role="tablist" aria-label="Filtrar conteúdo" style={{ marginBottom: 24 }}>
          {(['Tudo', 'Notícia', 'Coprel TV', 'CoprelCast'] as const).map((t) => <button key={t} role="tab" aria-selected={f === t} onClick={() => setF(t)}>{t === 'Notícia' ? 'Notícias' : t}</button>)}
        </div>
        <div className="grid" style={{ ['--min' as string]: '270px' }}>
          {noticias.filter((n) => f === 'Tudo' || n.tipo === f).map((n) => (
            <article key={n.slug} className="card" style={{ padding: 14 }}>
              <div className="media">[{n.tipo === 'Notícia' ? 'Foto' : n.tipo === 'Coprel TV' ? 'Vídeo' : 'Player Spotify'}]</div>
              <div style={{ padding: '8px 6px 4px', display: 'grid', gap: 6 }}>
                <span className="eyebrow" style={{ fontSize: 12 }}>{n.tipo} · {n.tag}</span>
                <h2 style={{ fontSize: 18, color: 'var(--ink)' }}>{n.titulo}</h2>
                <p style={{ fontSize: 14, color: 'var(--muted)' }}>{n.resumo}</p>
              </div>
            </article>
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
      <Head title="Buscar no site" summary="Procure por serviço, assunto ou palavra-chave." crumbs={[{ label: 'Busca' }]} />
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
      <Head title="Mapa do site e de-para das URLs" summary={`Todas as ${total} páginas da proposta, com a URL nova e as páginas atuais que ela substitui. Serve de base para os redirecionamentos 301.`} crumbs={[{ label: 'Mapa do site' }]} />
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
                  <td className="legacy">{p.isNew && !p.legacy?.length ? <span className="tag tag-new">Página nova</span> : <div style={{ display: 'grid', gap: 4 }}>{p.legacy!.map((l) => <code key={l}>{l}</code>)}</div>}{p.isNew && p.legacy?.length ? <div style={{ marginTop: 6 }}><span className="tag tag-new">Reformulada</span></div> : null}</td>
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
