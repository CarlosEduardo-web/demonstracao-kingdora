import { useId, type ReactNode } from 'react'
import { Revelar } from '@/componentes/animacao/Revelar'
import { cn } from '@/lib/cn'
import { Container } from './Container'

type SecaoProps = {
  /** id usado nas âncoras do menu (ex.: 'servicos' → '#servicos'). */
  id: string
  titulo: string
  subtitulo?: ReactNode
  /** Texto pequeno acima do título. */
  rotulo?: string
  children?: ReactNode
  className?: string
  /** Alinhamento do cabeçalho da seção. */
  alinhamento?: 'centro' | 'esquerda'
}

/** Seção da landing page: âncora, título (h2) ligado por aria-labelledby e conteúdo. */
export function Secao({ id, titulo, subtitulo, rotulo, children, className, alinhamento = 'centro' }: SecaoProps) {
  const idTitulo = useId()

  return (
    <section
      id={id}
      aria-labelledby={idTitulo}
      tabIndex={-1}
      className={cn('scroll-mt-20 py-16 focus:outline-none sm:py-24', className)}
    >
      <Container>
        <CabecalhoSecao idTitulo={idTitulo} titulo={titulo} subtitulo={subtitulo} rotulo={rotulo} alinhamento={alinhamento} />
        {children && <div className="mt-12 sm:mt-16">{children}</div>}
      </Container>
    </section>
  )
}

type CabecalhoSecaoProps = {
  idTitulo: string
  titulo: string
  subtitulo?: ReactNode
  rotulo?: string
  alinhamento?: 'centro' | 'esquerda'
}

/** Rótulo + título + subtítulo, reutilizado em seções com layout próprio. */
export function CabecalhoSecao({ idTitulo, titulo, subtitulo, rotulo, alinhamento = 'centro' }: CabecalhoSecaoProps) {
  return (
    <Revelar className={cn('max-w-2xl', alinhamento === 'centro' && 'mx-auto text-center')}>
      {rotulo && (
        <p className="text-sm font-semibold tracking-wide text-primaria-700 uppercase dark:text-primaria-300">
          {rotulo}
        </p>
      )}
      <h2 id={idTitulo} className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {titulo}
      </h2>
      {subtitulo && <p className="mt-4 text-lg text-pretty text-slate-600 dark:text-slate-300">{subtitulo}</p>}
    </Revelar>
  )
}
