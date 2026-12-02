const PATHS: Record<string, string> = {
  fatura: 'M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9zM14 3v6h6M8 13h8M8 17h5',
  banco: 'M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18',
  ajuda: 'M12 22a10 10 0 100-20 10 10 0 000 20zM9.1 9a3 3 0 015.8 1c0 2-3 2.5-3 4.5M12 17.5h.01',
  calc: 'M6 2h12a2 2 0 012 2v16a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2zM8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8',
  raio: 'M13 2L4 14h7l-1 8 9-12h-7z',
  agenda: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',
  religar: 'M3 12a9 9 0 0115.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 01-15.5 6.2L3 16M3 21v-5h5',
  mais: 'M12 5v14M5 12h14',
  pessoa: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0',
  troca: 'M7 7h13l-4-4M17 17H4l4 4',
  desligar: 'M12 2v10M18.4 6.6a9 9 0 11-12.8 0',
  camera: 'M3 7h4l2-3h6l2 3h4v13H3zM12 17a4 4 0 100-8 4 4 0 000 8z',
  chave: 'M4 12h6M14 12h6M10 8v8M14 8v8',
  projeto: 'M3 3h18v18H3zM3 9h18M9 21V9',
  sol: 'M12 17a5 5 0 100-10 5 5 0 000 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',
  doc: 'M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9zM14 3v6h6',
  grafico: 'M3 3v18h18M7 15l4-4 3 3 5-6',
  lampada: 'M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7V17h8v-2.3A7 7 0 0012 2z',
  arvore: 'M12 22v-6M12 2l7 10H5zM12 8l6 8H6z',
  escudo: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  alerta: 'M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z',
  tarifa: 'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6',
  bandeira: 'M4 22V4M4 4h13l-3 4 3 4H4',
  coracao: 'M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 000-7.8z',
  balanca: 'M12 3v18M5 21h14M6 7l-3 7a3 3 0 006 0zM18 7l-3 7a3 3 0 006 0zM6 7h12',
  busca: 'M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3',
  menu: 'M3 6h18M3 12h18M3 18h18',
  fechar: 'M18 6L6 18M6 6l12 12',
  seta: 'M5 12h14M13 6l6 6-6 6',
  baixo: 'M6 9l6 6 6-6',
  externo: 'M15 3h6v6M10 14L21 3M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6',
}

export function Icon({ name, size = 22 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name] ?? PATHS.doc} />
    </svg>
  )
}

export function Logo() {
  return (
    <span className="logo">
      <span className="logo-mark">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5BC24F" strokeWidth={2.4} aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg>
      </span>
      <span className="logo-word">coprel</span>
    </span>
  )
}
