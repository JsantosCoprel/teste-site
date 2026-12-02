export type Action = { label: string; href: string; kind?: 'primary' | 'secondary' }

export type Block =
  | { t: 'text'; title?: string; body: string | string[] }
  | { t: 'list'; title: string; items: string[]; intro?: string }
  | { t: 'steps'; title: string; items: { title: string; desc: string }[] }
  | { t: 'cta'; title: string; desc: string; actions: Action[] }
  | { t: 'form'; form: FormId }
  | { t: 'table'; title: string; cols: string[]; rows: string[][]; note?: string }
  | { t: 'cards'; title?: string; items: { title: string; desc: string; href: string; img?: string }[] }
  | { t: 'notice'; tone: 'info' | 'warn' | 'ok'; text: string }
  | { t: 'migrar'; text?: string }
  | { t: 'image'; src: string; alt: string; caption?: string; wide?: boolean }
  | { t: 'gallery'; title?: string; items: { src: string; alt: string; caption?: string }[] }
  | { t: 'stats'; items: { n: string; label: string }[] }
  | { t: 'files'; title: string; items: { label: string; href: string; meta?: string }[] }
  | { t: 'faq'; title: string; items: { q: string; a: string }[] }
  | { t: 'timeline'; title: string; items: { year: string; text: string }[] }

export type FormId =
  | 'nova-ligacao-pf'
  | 'nova-ligacao-pj'
  | 'geracao-distribuida'
  | 'solucoes'
  | 'comercializacao'
  | 'fale-conosco'
  | 'ouvidoria'
  | 'patrocinio'
  | 'fornecedor'
  | 'denuncia'
  | 'leitura'
  | 'historias'

export type SectionId = 'servicos' | 'empresas' | 'cooperativa' | 'comunidade' | 'noticias' | 'atendimento' | 'institucional'

export type Page = {
  path: string
  title: string
  section: SectionId
  group?: string
  summary: string
  kind: 'service' | 'info' | 'hub'
  icon?: string
  hero?: string
  legacy?: string[]
  isNew?: boolean
  compliance?: string
  blocks: Block[]
}
