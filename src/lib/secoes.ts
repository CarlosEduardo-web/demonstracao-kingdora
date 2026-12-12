import { conteudo } from '@/config/conteudo'
import type { IdSecao, Link } from '@/config/tipos'

const TODAS: IdSecao[] = ['beneficios', 'servicos', 'sobre', 'depoimentos', 'chamada', 'faq', 'contato']

/**
 * Esconde links para seções desativadas em conteudo.secoes,
 * evitando âncoras quebradas no menu e no rodapé.
 */
export function linkVisivel(link: Link, secoesAtivas: readonly IdSecao[] = conteudo.secoes): boolean {
  if (!link.href.startsWith('#')) return true
  const id = link.href.slice(1) as IdSecao
  return !TODAS.includes(id) || secoesAtivas.includes(id)
}
