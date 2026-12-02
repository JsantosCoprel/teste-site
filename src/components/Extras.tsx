import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MARCAS } from '../data/site'
import { Icon } from './Icon'
import { SmartLink } from './Layout'

const store = {
  get(k: string) { try { return localStorage.getItem(k) } catch { return null } },
  set(k: string, v: string) { try { localStorage.setItem(k, v) } catch { /* sem armazenamento */ } },
}

/** Faixa com as marcas do grupo: as empresas ficam fora do menu principal */
export function BrandStrip() {
  return (
    <div className="brands">
      <div className="wrap">
        <nav aria-label="Empresas Coprel" className="brands-list">
          {MARCAS.map((m, i) => (
            <span key={m.nome} className="brand-item">
              {i > 0 && <span className="brand-dot" aria-hidden="true">•</span>}
              <SmartLink href={m.href} className={i === 0 ? 'brand-main' : undefined}>{m.nome}</SmartLink>
            </span>
          ))}
        </nav>
        <nav aria-label="Acesso rápido" className="brands-list brands-right">
          <Link to="/para-sua-empresa">Para sua empresa</Link>
          <Link to="/trabalhe-conosco">Trabalhe conosco</Link>
          <Link to="/fornecedores">Fornecedores</Link>
        </nav>
      </div>
    </div>
  )
}

/** Consentimento de cookies com opção de rejeitar (LGPD) */
export function CookieBanner() {
  const [state, setState] = useState<string | null>(() => store.get('coprel-cookies'))
  const [prefs, setPrefs] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  if (state) return null
  const save = (v: string) => { store.set('coprel-cookies', v); setState(v) }
  return (
    <div className="cookie" role="region" aria-label="Aviso de cookies">
      <div className="wrap cookie-in">
        <div>
          <strong id="ck-t">Sua privacidade</strong>
          <p>Usamos cookies necessários para o site funcionar. Os de análise e marketing, só com a sua autorização. <Link to="/privacidade">Política de Privacidade</Link>.</p>
          {prefs && (
            <div className="ck-prefs">
              <label className="check"><input type="checkbox" checked disabled /> <span><b>Necessários</b>: sempre ativos</span></label>
              <label className="check"><input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} /> <span><b>Análise e marketing</b>: medir o uso do site e campanhas</span></label>
            </div>
          )}
        </div>
        <div className="ck-btns">
          <button className="btn btn-ghost-light" onClick={() => save('rejeitado')}>Rejeitar</button>
          {prefs
            ? <button className="btn btn-lime" onClick={() => save(analytics ? 'aceito' : 'rejeitado')}>Salvar escolhas</button>
            : <button className="btn btn-ghost-light" onClick={() => setPrefs(true)}>Preferências</button>}
          <button className="btn btn-lime" onClick={() => save('aceito')}>Aceitar</button>
        </div>
      </div>
    </div>
  )
}

/** Botão fixo de acessibilidade: tamanho do texto e alto contraste */
export function A11yWidget() {
  const [open, setOpen] = useState(false)
  const [scale, setScale] = useState(() => Number(store.get('coprel-scale') || 100))
  const [hc, setHc] = useState(() => store.get('coprel-hc') === '1')
  useEffect(() => { document.documentElement.style.fontSize = `${scale}%`; store.set('coprel-scale', String(scale)) }, [scale])
  useEffect(() => { document.documentElement.classList.toggle('hc', hc); store.set('coprel-hc', hc ? '1' : '0') }, [hc])
  useEffect(() => {
    const abrir = () => setOpen(true)
    window.addEventListener('coprel:a11y', abrir)
    return () => window.removeEventListener('coprel:a11y', abrir)
  }, [])
  return (
    <div className="a11y">
      {open && (
        <div className="a11y-panel" role="group" aria-label="Opções de acessibilidade">
          <div className="a11y-top"><strong>Acessibilidade</strong><button className="a11y-x" aria-label="Fechar opções de acessibilidade" onClick={() => setOpen(false)}>×</button></div>
          <div className="a11y-row">
            <button onClick={() => setScale(Math.max(90, scale - 10))} aria-label="Diminuir texto">A−</button>
            <span aria-live="polite">{scale}%</span>
            <button onClick={() => setScale(Math.min(150, scale + 10))} aria-label="Aumentar texto">A+</button>
          </div>
          <label className="check"><input type="checkbox" checked={hc} onChange={(e) => setHc(e.target.checked)} /> <span>Alto contraste</span></label>
          <p className="note">Tradução para Libras: integrar o VLibras do governo federal.</p>
          <Link to="/acessibilidade" onClick={() => setOpen(false)}>Sobre a acessibilidade do site</Link>
        </div>
      )}
      <button className="a11y-btn" aria-expanded={open} aria-label="Opções de acessibilidade" onClick={() => setOpen(!open)}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="4.5" r="1.8" /><path d="M5 8.5l7 1.5 7-1.5M12 10v5M9 21l3-6 3 6" /></svg>
      </button>
    </div>
  )
}

/** Pesquisa de satisfação (NPS) */
export function Nps() {
  const [nota, setNota] = useState<number | null>(null)
  const [enviado, setEnviado] = useState(false)
  if (enviado) return <section className="nps"><div className="wrap"><p role="status"><strong>Obrigado!</strong> Sua avaliação ajuda a melhorar o site da Coprel.</p></div></section>
  return (
    <section className="nps" aria-labelledby="nps-t">
      <div className="wrap nps-in">
        <p id="nps-t"><strong>De 0 a 10, como você avalia sua experiência com o site da Coprel?</strong></p>
        <div className="nps-scale" role="radiogroup" aria-labelledby="nps-t">
          {Array.from({ length: 11 }, (_, n) => (
            <button key={n} role="radio" aria-checked={nota === n} className={nota === n ? 'on' : ''} onClick={() => setNota(n)}>{n}</button>
          ))}
        </div>
        <div className="nps-legend"><span>Péssima</span><span>Excelente</span></div>
        {nota !== null && <button className="btn btn-primary" onClick={() => setEnviado(true)}>Enviar avaliação</button>}
      </div>
    </section>
  )
}

export function GroupIcon({ name }: { name: string }) {
  return <span className="icon-box"><Icon name={name} /></span>
}
