import { MotionConfig } from 'motion/react'
import { Suspense, useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { BotaoWhatsAppFlutuante } from './BotaoWhatsAppFlutuante'
import { Cabecalho } from './Cabecalho'
import { Carregando } from './Carregando'
import { LinkPularConteudo } from './LinkPularConteudo'
import { Rodape } from './Rodape'

/** Leva até a seção da âncora (#servicos), esperando a página renderizar. */
function rolarParaAncora(hash: string, tentativas = 10) {
  const alvo = document.getElementById(decodeURIComponent(hash.slice(1)))
  if (!alvo) {
    if (tentativas > 0) requestAnimationFrame(() => rolarParaAncora(hash, tentativas - 1))
    return
  }
  const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  alvo.scrollIntoView({ behavior: reduzirMovimento ? 'auto' : 'smooth', block: 'start' })
  // Leva o foco junto, para teclado e leitores de tela continuarem dali
  alvo.focus({ preventScroll: true })
}

/** Estrutura comum: link de pular, cabeçalho, conteúdo, rodapé e WhatsApp. */
export function LayoutPrincipal() {
  const { pathname, hash, key } = useLocation()
  const principalRef = useRef<HTMLElement>(null)
  const anterior = useRef({ pathname, key })

  useEffect(() => {
    if (anterior.current.key === key) {
      // Primeira renderização: respeita uma âncora vinda na URL
      if (hash) rolarParaAncora(hash)
      return
    }
    const mudouPagina = anterior.current.pathname !== pathname
    anterior.current = { pathname, key }

    if (hash) {
      rolarParaAncora(hash)
    } else if (mudouPagina) {
      // Troca de página: volta ao topo e foca o conteúdo para leitores de tela
      window.scrollTo({ top: 0 })
      principalRef.current?.focus({ preventScroll: true })
    }
  }, [pathname, hash, key])

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-dvh flex-col">
        <LinkPularConteudo />
        <Cabecalho />
        <main id="conteudo" ref={principalRef} tabIndex={-1} className="flex-1 focus:outline-none">
          <Suspense fallback={<Carregando />}>
            <Outlet />
          </Suspense>
        </main>
        <Rodape />
        <BotaoWhatsAppFlutuante />
      </div>
    </MotionConfig>
  )
}
