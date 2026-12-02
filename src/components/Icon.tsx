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
  casa: 'M3 11l9-7 9 7M5 9.5V20h5v-6h4v6h5V9.5',
  grade: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  acess: 'M12 6.3a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6zM5 8.5l7 1.5 7-1.5M12 10v5M9 21l3-6 3 6',
  fechar: 'M18 6L6 18M6 6l12 12',
  seta: 'M5 12h14M13 6l6 6-6 6',
  baixo: 'M6 9l6 6 6-6',
  externo: 'M15 3h6v6M10 14L21 3M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6',
  tel: 'M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z',
  whats: 'M3 21l1.7-5A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4.5-1.3L3 21z',
  entrar: 'M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3',
  arquivo: 'M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9zM14 3v6h6M12 12v6M9 15l3 3 3-3',
  esquerda: 'M15 18l-6-6 6-6',
  direita: 'M9 18l6-6-6-6',
  pin: 'M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
}

/** Ícones sólidos das redes sociais (formas simplificadas) */
const SOCIAL: Record<string, string> = {
  facebook: 'M14 8h2V5h-2c-2 0-3.5 1.6-3.5 3.6V10H9v3h1.5v7h3v-7H16l.5-3h-3V8.8c0-.5.2-.8.5-.8z',
  youtube: 'M10 9.2v5.6l4.8-2.8L10 9.2z',
  instagram: 'M8.5 6h7A2.5 2.5 0 0118 8.5v7a2.5 2.5 0 01-2.5 2.5h-7A2.5 2.5 0 016 15.5v-7A2.5 2.5 0 018.5 6zm3.5 3.2a2.8 2.8 0 100 5.6 2.8 2.8 0 000-5.6zM15.6 7.6a.8.8 0 100 1.6.8.8 0 000-1.6z',
  linkedin: 'M7 10h2.4v7H7v-7zm1.2-3.6a1.3 1.3 0 110 2.6 1.3 1.3 0 010-2.6zM11 10h2.3v1c.4-.7 1.2-1.2 2.4-1.2 2 0 2.6 1.2 2.6 3V17h-2.4v-3.6c0-.9-.2-1.6-1.1-1.6-1 0-1.4.7-1.4 1.6V17H11v-7z',
  spotify: 'M7.5 10.3c3-.9 6.6-.6 9.3 1M8 13c2.5-.6 5-.4 7.3.9M8.6 15.5c2-.4 3.8-.2 5.4.7',
}

export function SocialIcon({ name }: { name: string }) {
  const stroke = name === 'spotify'
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" fill={stroke ? 'none' : 'currentColor'} stroke={stroke ? 'currentColor' : 'none'} strokeWidth={1.8} strokeLinecap="round">
      <path d={SOCIAL[name]} />
    </svg>
  )
}

export function Icon({ name, size = 22 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name] ?? PATHS.doc} />
    </svg>
  )
}

export function Logo({ height }: { height?: number }) {
  return <img src="/logo-coprel.png" alt="Coprel" style={height ? { height } : undefined} />
}
