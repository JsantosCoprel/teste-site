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
      return <section>{b.title && <h2 style={{ fontSize: 22, marginBottom: 8 }}>{b.title}</h2>}<p>{b.body}</p></section>
    case 'list':
      return <section><h2 style={{ fontSize: 22 }}>{b.title}</h2><ul className="ul">{b.items.map((x) => <li key={x}>{x}</li>)}</ul></section>
    case 'steps':
      return <section><h2 style={{ fontSize: 22 }}>{b.title}</h2><ol className="steps">{b.items.map((s) => <li key={s.title}><strong>{s.title}</strong><span>{s.desc}</span></li>)}</ol></section>
    case 'cta':
      return (
        <section className="cta">
          <h2>{b.title}</h2>
          <p>{b.desc}</p>
          <div className="btns">
            {b.actions.map((a) => <SmartLink key={a.label} href={a.href} className={`btn ${a.kind === 'primary' ? 'btn-light' : 'btn-ghost-light'}`}>{a.label}</SmartLink>)}
          </div>
        </section>
      )
    case 'form':
      return <Form id={b.form} />
    case 'table':
      return (
        <section>
          <h2 style={{ fontSize: 22 }}>{b.title}</h2>
          <div className="tbl-wrap">
            <table>
              <caption className="sr-only">{b.title}</caption>
              <thead><tr>{b.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
              <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => j === 0 ? <th key={j} scope="row" style={{ background: 'none', fontWeight: 600, whiteSpace: 'normal' }}>{c}</th> : <td key={j}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
          {b.note && <p className="note">{b.note}</p>}
        </section>
      )
    case 'cards':
      return (
        <section>
          {b.title && <h2 style={{ fontSize: 22, marginBottom: 14 }}>{b.title}</h2>}
          <div className="grid" style={{ ['--min' as string]: '220px' }}>
            {b.items.map((c) => <SmartLink key={c.title} href={c.href} className="card"><h3>{c.title}</h3><p>{c.desc}</p></SmartLink>)}
          </div>
        </section>
      )
    case 'notice':
      return <div className={`notice notice-${b.tone}`} role={b.tone === 'warn' ? 'alert' : undefined}><Icon name={b.tone === 'warn' ? 'alerta' : 'ajuda'} size={20} /><span>{b.text}</span></div>
    case 'migrar':
      return <div className="migrar"><strong>Conteúdo a migrar do site atual.</strong>{b.text ? ` ${b.text}` : ''}</div>
  }
}
