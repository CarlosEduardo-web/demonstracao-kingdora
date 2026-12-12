// Transforma a configuração (marca.ts + conteudo.ts) em CSS e tags de <head>.
// Usado pelo plugin do vite.config.ts no desenvolvimento e no build.
// Arquivo puro: sem APIs do navegador.
import type { Conteudo, CorHex, Fonte, Marca } from './tipos.ts'

const hexValido = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i

/** Valida e expande uma cor hexadecimal (#abc → #aabbcc). */
export function normalizarHex(cor: string): CorHex {
  if (!hexValido.test(cor)) {
    throw new Error(`Cor inválida em src/config/marca.ts: "${cor}". Use hexadecimal, por exemplo #2563eb.`)
  }
  const valor = cor.slice(1).toLowerCase()
  const completo = valor.length === 3 ? [...valor].map((c) => c + c).join('') : valor
  return `#${completo}`
}

function luminancia(cor: string): number {
  const hex = normalizarHex(cor).slice(1)
  const [r, g, b] = [0, 2, 4].map((i) => {
    const canal = Number.parseInt(hex.slice(i, i + 2), 16) / 255
    return canal <= 0.03928 ? canal / 12.92 : ((canal + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** Razão de contraste WCAG entre duas cores (1 a 21). */
export function contraste(a: string, b: string): number {
  const [claro, escuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x)
  return (claro + 0.05) / (escuro + 0.05)
}

const BRANCO = '#ffffff'
const QUASE_PRETO = '#0f172a'

/** Cor de texto legível sobre um fundo: branco quando atinge 4.5:1, senão a de maior contraste. */
export function corDeTexto(fundo: CorHex, preferencia: 'auto' | CorHex): CorHex {
  if (preferencia !== 'auto') return normalizarHex(preferencia)
  if (contraste(fundo, BRANCO) >= 4.5) return BRANCO
  return contraste(fundo, BRANCO) >= contraste(fundo, QUASE_PRETO) ? BRANCO : QUASE_PRETO
}

const PILHA_SISTEMA =
  'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'

function pilhaFonte(fonte: Fonte): string {
  return fonte.nome ? `"${fonte.nome}", ${PILHA_SISTEMA}` : PILHA_SISTEMA
}

const raios = { reto: '0.25rem', suave: '0.75rem', arredondado: '1.5rem' } as const
const raiosBotao = { reto: '0.25rem', suave: '0.75rem', pilula: '9999px' } as const
const sombras = {
  nenhuma: 'none',
  suaves: '0 1px 2px rgb(15 23 42 / 0.04), 0 8px 24px rgb(15 23 42 / 0.06)',
  marcadas: '0 2px 4px rgb(15 23 42 / 0.08), 0 16px 40px rgb(15 23 42 / 0.16)',
} as const

/** Variáveis CSS da marca. O src/index.css transforma cada uma em utilitário do Tailwind. */
export function gerarCssMarca(marca: Marca): string {
  const primaria = normalizarHex(marca.cores.primaria)
  const destaque = normalizarHex(marca.cores.destaque)

  const variaveis: Record<string, string> = {
    '--marca-primaria': primaria,
    '--marca-destaque': destaque,
    '--marca-texto-sobre-primaria': corDeTexto(primaria, marca.cores.textoSobrePrimaria),
    '--marca-texto-sobre-destaque': corDeTexto(destaque, marca.cores.textoSobreDestaque),
    '--marca-fonte-titulos': pilhaFonte(marca.fontes.titulos),
    '--marca-fonte-texto': pilhaFonte(marca.fontes.texto),
    '--marca-raio': raios[marca.estilo.arredondamento],
    '--marca-raio-botao': raiosBotao[marca.estilo.botoes],
    '--marca-sombra': sombras[marca.estilo.sombras],
  }

  return `:root{${Object.entries(variaveis)
    .map(([nome, valor]) => `${nome}:${valor}`)
    .join(';')}}`
}

/** URL do Google Fonts com as famílias e pesos configurados, ou null se só houver fontes do sistema. */
export function urlGoogleFonts(marca: Marca): string | null {
  const familias = new Map<string, Set<number>>()
  for (const fonte of [marca.fontes.titulos, marca.fontes.texto]) {
    if (!fonte.nome) continue
    const pesos = familias.get(fonte.nome) ?? new Set<number>()
    fonte.pesos.forEach((peso) => pesos.add(peso))
    familias.set(fonte.nome, pesos)
  }
  if (familias.size === 0) return null

  const parametros = [...familias].map(([nome, pesos]) => {
    const lista = [...pesos].sort((a, b) => a - b).join(';')
    return `family=${encodeURIComponent(nome).replace(/%20/g, '+')}:wght@${lista}`
  })
  return `https://fonts.googleapis.com/css2?${parametros.join('&')}&display=swap`
}

/** Escapa texto para uso seguro em atributos e conteúdo HTML. */
export function escaparHtml(texto: string): string {
  return texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function absoluta(caminho: string, urlSite: string): string {
  if (/^https?:\/\//.test(caminho) || !urlSite) return caminho
  return `${urlSite}${caminho.startsWith('/') ? '' : '/'}${caminho}`
}

/** Dados estruturados (schema.org) para o Google: empresa e perguntas frequentes. */
export function gerarDadosEstruturados(marca: Marca, conteudo: Conteudo, urlSite: string): object[] {
  const { empresa } = conteudo
  const organizacao: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: empresa.nome || marca.nome,
  }
  if (urlSite) organizacao.url = `${urlSite}/`
  if (marca.logo && urlSite) organizacao.logo = absoluta(marca.logo.src, urlSite)
  if (empresa.email) organizacao.email = empresa.email
  if (empresa.telefone) organizacao.telephone = empresa.telefone
  if (empresa.endereco) organizacao.address = empresa.endereco
  if (conteudo.redesSociais.length) organizacao.sameAs = conteudo.redesSociais.map((r) => r.url)

  const dados: object[] = [organizacao]

  if (conteudo.secoes.includes('faq') && conteudo.faq.itens.length) {
    dados.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: conteudo.faq.itens.map((item) => ({
        '@type': 'Question',
        name: item.pergunta,
        acceptedAnswer: { '@type': 'Answer', text: item.resposta },
      })),
    })
  }
  return dados
}

const scriptTemaSistema =
  "(function(){var m=window.matchMedia('(prefers-color-scheme: dark)');" +
  "function a(){document.documentElement.dataset.tema=m.matches?'escuro':'claro'}" +
  "a();m.addEventListener('change',a)})()"

/** Atributo data-tema do <html> (o modo "sistema" é resolvido por script no navegador). */
export function atributoTema(marca: Marca): string {
  return marca.estilo.tema === 'sistema' ? '' : ` data-tema="${marca.estilo.tema}"`
}

/** Todas as tags de <head> geradas a partir da configuração. */
export function gerarHead(marca: Marca, conteudo: Conteudo, urlSite: string): string {
  const { seo } = conteudo
  const e = escaparHtml
  const tags: string[] = []
  const meta = (atributo: 'name' | 'property', chave: string, valor: string) =>
    tags.push(`<meta ${atributo}="${chave}" content="${e(valor)}" />`)

  tags.push(`<title>${e(seo.titulo)}</title>`)
  meta('name', 'description', seo.descricao)
  meta('name', 'robots', 'index, follow')
  meta('name', 'theme-color', normalizarHex(marca.cores.primaria))
  meta('name', 'color-scheme', { claro: 'light', escuro: 'dark', sistema: 'light dark' }[marca.estilo.tema])

  const tipoIcone = marca.favicon.endsWith('.svg') ? ' type="image/svg+xml"' : ''
  tags.push(`<link rel="icon"${tipoIcone} href="${e(marca.favicon)}" />`)
  if (urlSite) tags.push(`<link rel="canonical" href="${e(`${urlSite}/`)}" />`)

  meta('property', 'og:type', 'website')
  meta('property', 'og:locale', 'pt_BR')
  meta('property', 'og:site_name', marca.nome)
  meta('property', 'og:title', seo.titulo)
  meta('property', 'og:description', seo.descricao)
  if (urlSite) meta('property', 'og:url', `${urlSite}/`)
  if (seo.imagemSocial) {
    meta('property', 'og:image', absoluta(seo.imagemSocial, urlSite))
    meta('name', 'twitter:card', 'summary_large_image')
  } else {
    meta('name', 'twitter:card', 'summary')
  }

  const fontes = urlGoogleFonts(marca)
  if (fontes) {
    tags.push('<link rel="preconnect" href="https://fonts.googleapis.com" />')
    tags.push('<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />')
    tags.push(`<link rel="stylesheet" href="${e(fontes)}" />`)
  }

  tags.push(`<style id="marca">${gerarCssMarca(marca)}</style>`)
  if (marca.estilo.tema === 'sistema') tags.push(`<script>${scriptTemaSistema}</script>`)

  for (const dados of gerarDadosEstruturados(marca, conteudo, urlSite)) {
    // "<" escapado evita que um texto feche a tag <script> por engano
    const json = JSON.stringify(dados).replace(/</g, '\\u003c')
    tags.push(`<script type="application/ld+json">${json}</script>`)
  }

  return tags.map((tag) => `    ${tag}`).join('\n')
}

/** Avisos sobre itens de exemplo ou fora do recomendado. Não interrompem o build. */
export function verificarConfiguracao(marca: Marca, conteudo: Conteudo): string[] {
  const avisos: string[] = []
  normalizarHex(marca.cores.primaria)
  normalizarHex(marca.cores.destaque)

  if (conteudo.whatsapp.numero.startsWith('5500')) {
    avisos.push('WhatsApp ainda com o número de exemplo (conteudo.ts > whatsapp.numero).')
  }
  if (conteudo.whatsapp.numero && !/^\d{12,13}$/.test(conteudo.whatsapp.numero)) {
    avisos.push('WhatsApp: use só números com DDI e DDD, ex.: 5511912345678.')
  }
  if (conteudo.seo.titulo.length > 65) avisos.push(`SEO: título com ${conteudo.seo.titulo.length} caracteres (ideal: até 60).`)
  if (conteudo.seo.descricao.length > 160) {
    avisos.push(`SEO: descrição com ${conteudo.seo.descricao.length} caracteres (ideal: até 155).`)
  }
  if (conteudo.hero.tituloDestaque && !conteudo.hero.titulo.includes(conteudo.hero.tituloDestaque)) {
    avisos.push('Hero: "tituloDestaque" precisa ser um trecho de "titulo".')
  }
  return avisos
}
