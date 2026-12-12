type AtributoChave = 'name' | 'property'

/** Cria ou atualiza uma <meta> no <head>. */
export function definirMeta(atributo: AtributoChave, chave: string, conteudo: string): void {
  let elemento = document.head.querySelector<HTMLMetaElement>(`meta[${atributo}="${chave}"]`)
  if (!elemento) {
    elemento = document.createElement('meta')
    elemento.setAttribute(atributo, chave)
    document.head.appendChild(elemento)
  }
  elemento.content = conteudo
}

/** Cria ou atualiza o <link rel="canonical">. */
export function definirCanonical(url: string): void {
  let elemento = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!elemento) {
    elemento = document.createElement('link')
    elemento.rel = 'canonical'
    document.head.appendChild(elemento)
  }
  elemento.href = url
}
