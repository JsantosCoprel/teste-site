import type { Block } from '../data/types'
import { Form } from './Forms'
import { SmartLink } from './Layout'
import { Icon } from './Icon'

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="blocks">
      {blocks.map((b, i) => <BlockView key={i} b={b} />)}
    </div>
  )
}

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case 'text':
      return (
        <section>
          {b.title && <h2 style={{ marginBottom: 10 }}>{b.title}</h2>}
          {(Array.isArray(b.body) ? b.body : [b.body]).map((p, i) => <p key={i} style={{ marginTop: i ? 12 : 0 }}>{p}</p>)}
        </section>
      )
    case 'list':
      return <section><h2>{b.title}</h2>{b.intro && <p style={{ marginTop: 8 }}>{b.intro}</p>}<ul className="ul">{b.items.map((x) => <li key={x}>{x}</li>)}</ul></section>
    case 'steps':
      return <section><h2>{b.title}</h2><ol className="steps">{b.items.map((s) => <li key={s.title}><strong>{s.title}</strong><span>{s.desc}</span></li>)}</ol></section>
    case 'cta':
      return (
        <section className="cta">
          <h2>{b.title}</h2>
          <p>{b.desc}</p>
          <div className="btns">
            {b.actions.map((a) => <SmartLink key={a.label} href={a.href} className={`btn ${a.kind === 'primary' ? 'btn-lime' : 'btn-ghost-light'}`}>{a.label}</SmartLink>)}
          </div>
        </section>
      )
    case 'form':
      return <Form id={b.form} />
    case 'table':
      return (
        <section>
          <h2>{b.title}</h2>
          <div className="tbl-wrap">
            <table>
              <caption className="sr-only">{b.title}</caption>
              <thead><tr>{b.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
              <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
          {b.note && <p className="note">{b.note}</p>}
        </section>
      )
    case 'cards':
      return (
        <section>
          {b.title && <h2 style={{ marginBottom: 16 }}>{b.title}</h2>}
          <div className="grid" style={{ ['--min' as string]: '220px' }}>
            {b.items.map((c) => (
              <SmartLink key={c.title} href={c.href} className="card">
                {c.img && <img className="thumb" src={c.img} alt="" loading="lazy" />}
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </SmartLink>
            ))}
          </div>
        </section>
      )
    case 'notice':
      return <div className={`notice notice-${b.tone}`} role={b.tone === 'warn' ? 'note' : undefined}><Icon name={b.tone === 'warn' ? 'alerta' : 'ajuda'} size={20} /><span>{b.text}</span></div>
    case 'migrar':
      return <div className="migrar"><strong>Conteúdo a migrar do site atual.</strong>{b.text ? ` ${b.text}` : ''}</div>
    case 'image':
      return <figure className="fig"><img src={b.src} alt={b.alt} loading="lazy" />{b.caption && <figcaption className="note">{b.caption}</figcaption>}</figure>
    case 'gallery':
      return (
        <section>
          {b.title && <h2>{b.title}</h2>}
          <div className="gallery">
            {b.items.map((g) => <figure key={g.src}><img src={g.src} alt={g.alt} loading="lazy" />{g.caption && <figcaption>{g.caption}</figcaption>}</figure>)}
          </div>
        </section>
      )
    case 'stats':
      return <div className="stats">{b.items.map((s) => <div key={s.label} className="stat"><b>{s.n}</b><span>{s.label}</span></div>)}</div>
    case 'files':
      return (
        <section>
          <h2>{b.title}</h2>
          <ul className="files">
            {b.items.map((f) => (
              <li key={f.href}><SmartLink href={f.href}><span style={{ display: 'inline-flex', gap: 10, alignItems: 'center' }}><Icon name="arquivo" size={20} />{f.label}</span>{f.meta && <span className="meta">{f.meta}</span>}</SmartLink></li>
            ))}
          </ul>
        </section>
      )
    case 'faq':
      return (
        <section className="faq">
          <h2>{b.title}</h2>
          {b.items.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </section>
      )
    case 'timeline':
      return (
        <section>
          <h2>{b.title}</h2>
          <ol className="tl">{b.items.map((t) => <li key={t.year + t.text}><b>{t.year}</b>{t.text}</li>)}</ol>
        </section>
      )
  }
}
