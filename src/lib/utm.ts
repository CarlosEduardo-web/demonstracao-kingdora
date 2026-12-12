// Guarda os parâmetros de campanha (utm_*) da visita para enviá-los junto com o lead.
// Assim é possível saber de qual anúncio ou rede social cada contato veio.

const CHAVES = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const
const ARMAZENAMENTO = 'landing:utm'

export type Utm = Partial<Record<(typeof CHAVES)[number], string>>

export function extrairUtm(busca: string): Utm {
  const parametros = new URLSearchParams(busca)
  const utm: Utm = {}
  for (const chave of CHAVES) {
    const valor = parametros.get(chave)
    if (valor) utm[chave] = valor.slice(0, 200)
  }
  return utm
}

/** Chame ao abrir o site: guarda as UTMs da URL para o restante da visita. */
export function registrarUtm(busca: string = window.location.search): void {
  const utm = extrairUtm(busca)
  if (Object.keys(utm).length === 0) return
  try {
    sessionStorage.setItem(ARMAZENAMENTO, JSON.stringify(utm))
  } catch {
    // Armazenamento indisponível (modo privado, bloqueio): segue sem guardar.
  }
}

export function obterUtm(): Utm {
  try {
    const salvo = sessionStorage.getItem(ARMAZENAMENTO)
    if (salvo) return JSON.parse(salvo) as Utm
  } catch {
    // Ignora e usa a URL atual
  }
  return extrairUtm(window.location.search)
}
