import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { BotaoLink } from '@/componentes/ui/Botao'
import { Container } from '@/componentes/ui/Container'
import { Icone } from '@/componentes/ui/Icone'
import { LinkDestino } from '@/componentes/ui/LinkDestino'
import { Logo } from '@/componentes/ui/Logo'
import { conteudo } from '@/config/conteudo'
import { cn } from '@/lib/cn'
import { linkVisivel } from '@/lib/secoes'

const estiloLink =
  'rounded-botao px-3 py-2 text-sm font-medium text-slate-700 transition-colors duration-200 ' +
  'hover:bg-primaria-50 hover:text-primaria-800 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white'

/** Cabeçalho configurável em conteudo.ts > cabecalho (links, botão e transparência). */
export function Cabecalho() {
  const { cta, transparenteNoTopo } = conteudo.cabecalho
  const links = conteudo.cabecalho.links.filter((link) => linkVisivel(link))
  const { pathname } = useLocation()
  const [aberto, setAberto] = useState(false)
  const [rolado, setRolado] = useState(false)
  const idMenu = useId()
  const botaoRef = useRef<HTMLButtonElement>(null)

  // Transparente só no topo da página inicial, sobre o hero
  const transparente = transparenteNoTopo && pathname === '/' && !rolado && !aberto

  useEffect(() => {
    function aoRolar() {
      setRolado(window.scrollY > 16)
    }
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  // Esc fecha o menu do celular e devolve o foco ao botão
  useEffect(() => {
    if (!aberto) return
    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key === 'Escape') {
        setAberto(false)
        botaoRef.current?.focus()
      }
    }
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [aberto])

  const fechar = () => setAberto(false)

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300',
        transparente
          ? 'border-transparent bg-transparent'
          : 'border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90',
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-20">
        <Link to="/" onClick={fechar} className="rounded-marca" aria-label={`${conteudo.empresa.nome}: página inicial`}>
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <LinkDestino href={link.href} className={estiloLink}>
                  {link.texto}
                </LinkDestino>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* No celular o botão fica dentro do menu, para não espremer o logotipo */}
          {cta && (
            <span className="hidden sm:block">
              <BotaoLink href={cta.href} tamanho="sm">
                {cta.texto}
              </BotaoLink>
            </span>
          )}
          {links.length > 0 && (
            <button
              ref={botaoRef}
              type="button"
              onClick={() => setAberto((valor) => !valor)}
              aria-expanded={aberto}
              aria-controls={idMenu}
              aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
              className="inline-flex size-11 items-center justify-center rounded-botao text-slate-700 transition-colors hover:bg-slate-100 lg:hidden dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Icone nome={aberto ? 'fechar' : 'menu'} />
            </button>
          )}
        </div>
      </Container>

      <AnimatePresence initial={false}>
        {aberto && (
          <motion.nav
            id={idMenu}
            aria-label="Menu do celular"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            // Sobrepõe a página (absolute): abrir/fechar não desloca o conteúdo nem a rolagem
            className="absolute inset-x-0 top-full overflow-hidden border-t border-b border-slate-200 bg-white shadow-lg lg:hidden dark:border-slate-800 dark:bg-slate-950"
          >
            <Container>
              <ul className="flex flex-col gap-1 py-3">
                {links.map((link) => (
                  <li key={`${link.texto}-${link.href}`}>
                    <LinkDestino href={link.href} onClick={fechar} className={cn(estiloLink, 'block py-3 text-base')}>
                      {link.texto}
                    </LinkDestino>
                  </li>
                ))}
                {cta && (
                  <li className="pt-2 sm:hidden">
                    <BotaoLink href={cta.href} onClick={fechar} className="w-full">
                      {cta.texto}
                    </BotaoLink>
                  </li>
                )}
              </ul>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
