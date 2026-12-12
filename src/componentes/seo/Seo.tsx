import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { conteudo } from '@/config/conteudo'
import { marca } from '@/config/marca'
import { definirCanonical, definirMeta } from '@/lib/seo'

type SeoProps = {
  /** Título de páginas internas. Vira "Título | Nome da marca". Omita na página inicial. */
  titulo?: string
  descricao?: string
  /** Use em páginas que não devem aparecer no Google (ex.: 404). */
  semIndexar?: boolean
}

const urlSite = (import.meta.env.VITE_SITE_URL ?? '').replace(/\/$/, '')

/**
 * Atualiza o <head> ao navegar entre páginas. Os valores iniciais da página
 * inicial já vêm no HTML gerado pelo build (plugin "landing-marca").
 */
export function Seo({ titulo, descricao = conteudo.seo.descricao, semIndexar = false }: SeoProps) {
  const { pathname } = useLocation()

  useEffect(() => {
    const tituloCompleto = titulo ? `${titulo} | ${marca.nome}` : conteudo.seo.titulo
    const url = `${urlSite || window.location.origin}${pathname}`

    document.title = tituloCompleto
    definirMeta('name', 'description', descricao)
    definirMeta('name', 'robots', semIndexar ? 'noindex, nofollow' : 'index, follow')
    definirMeta('property', 'og:title', tituloCompleto)
    definirMeta('property', 'og:description', descricao)
    definirMeta('property', 'og:url', url)
    definirCanonical(url)
  }, [titulo, descricao, semIndexar, pathname])

  return null
}
