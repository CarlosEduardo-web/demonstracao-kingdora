import { motion } from 'motion/react'
import { BotaoLink } from '@/componentes/ui/Botao'
import { Container } from '@/componentes/ui/Container'
import { Icone } from '@/componentes/ui/Icone'
import type { Conteudo } from '@/config/tipos'
import { cn } from '@/lib/cn'

const suave = [0.22, 1, 0.36, 1] as const

type HeroProps = Conteudo['hero'] & {
  /** Puxa o hero para baixo do cabeçalho transparente. */
  sobCabecalho?: boolean
}

/** Divide o título para colorir o trecho em destaque. */
function TituloComDestaque({ titulo, destaque }: { titulo: string; destaque?: string }) {
  const indice = destaque ? titulo.indexOf(destaque) : -1
  if (!destaque || indice < 0) return <>{titulo}</>

  return (
    <>
      {titulo.slice(0, indice)}
      <span className="bg-linear-to-r from-primaria to-destaque bg-clip-text text-transparent">{destaque}</span>
      {titulo.slice(indice + destaque.length)}
    </>
  )
}

export function Hero({
  rotulo,
  titulo,
  tituloDestaque,
  subtitulo,
  imagem,
  ctaPrimario,
  ctaSecundario,
  provas,
  sobCabecalho = false,
}: HeroProps) {
  return (
    <section
      aria-labelledby="hero-titulo"
      className={cn('relative isolate overflow-hidden', sobCabecalho && '-mt-16 pt-16 sm:-mt-20 sm:pt-20')}
    >
      {/* Fundo decorativo com as cores da marca */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-linear-to-b from-primaria-50 to-white dark:from-slate-900 dark:to-slate-950" />
        <div className="absolute -top-40 -right-32 size-[32rem] rounded-full bg-primaria-200/60 blur-3xl motion-safe:animate-flutuar dark:bg-primaria-900/40" />
        <div className="absolute -bottom-40 -left-32 size-[28rem] rounded-full bg-destaque-200/50 blur-3xl motion-safe:animate-flutuar dark:bg-destaque-900/30" />
      </div>

      <Container
        className={cn(
          'grid items-center gap-12 py-16 sm:py-20 lg:py-28',
          imagem ? 'lg:grid-cols-2' : 'max-w-4xl text-center',
        )}
      >
        <div>
          {rotulo && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: suave }}
              className="inline-flex items-center gap-2 rounded-botao border border-primaria-200 bg-white/80 px-4 py-1.5 text-sm font-medium text-primaria-800 dark:border-primaria-800 dark:bg-slate-900/80 dark:text-primaria-200"
            >
              <span aria-hidden="true" className="size-2 rounded-full bg-primaria" />
              {rotulo}
            </motion.p>
          )}

          <motion.h1
            id="hero-titulo"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: suave, delay: 0.1 }}
            className="mt-6 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            <TituloComDestaque titulo={titulo} destaque={tituloDestaque} />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: suave, delay: 0.2 }}
            className={cn('mt-6 text-lg text-pretty text-slate-600 sm:text-xl dark:text-slate-300', !imagem && 'mx-auto max-w-2xl')}
          >
            {subtitulo}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: suave, delay: 0.3 }}
            className={cn('mt-10 flex flex-col gap-3 sm:flex-row', !imagem && 'justify-center')}
          >
            <BotaoLink href={ctaPrimario.href} tamanho="lg" className="w-full sm:w-auto">
              {ctaPrimario.texto}
            </BotaoLink>
            {ctaSecundario && (
              <BotaoLink
                href={ctaSecundario.href}
                variante={ctaSecundario.href === 'whatsapp' ? 'whatsapp' : 'secundario'}
                tamanho="lg"
                className="w-full sm:w-auto"
              >
                {ctaSecundario.href === 'whatsapp' && <Icone nome="whatsapp" className="size-5" />}
                {ctaSecundario.texto}
              </BotaoLink>
            )}
          </motion.div>

          {provas.length > 0 && (
            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className={cn('mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-300', !imagem && 'justify-center')}
            >
              {provas.map((prova) => (
                <li key={prova} className="flex items-center gap-2">
                  <Icone nome="check" className="size-4 text-primaria-700 dark:text-primaria-300" />
                  {prova}
                </li>
              ))}
            </motion.ul>
          )}
        </div>

        {imagem && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: suave, delay: 0.2 }}
            className="relative"
          >
            <img
              src={imagem.src}
              alt={imagem.alt}
              width={imagem.largura}
              height={imagem.altura}
              // Imagem principal: carrega com prioridade (melhora o LCP)
              fetchPriority="high"
              className="h-auto w-full rounded-marca shadow-marca"
            />
          </motion.div>
        )}
      </Container>
    </section>
  )
}
