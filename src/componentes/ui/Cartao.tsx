import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type CartaoProps = {
  children: ReactNode
  className?: string
  /** Realça o cartão com a cor primária (ex.: plano mais procurado). */
  realcado?: boolean
  /** Elemento HTML. Use 'article' para conteúdo independente (depoimento, serviço). */
  como?: 'div' | 'article'
}

/** Superfície com borda, cantos e sombra da marca. */
export function Cartao({ children, className, realcado = false, como: Elemento = 'div' }: CartaoProps) {
  return (
    <Elemento
      className={cn(
        'group relative h-full rounded-marca border bg-white p-6 shadow-marca sm:p-8',
        'transition-[box-shadow,transform,border-color] duration-300 ease-suave hover:-translate-y-1',
        'dark:bg-slate-900',
        realcado
          ? 'border-primaria-400 ring-1 ring-primaria-400 dark:border-primaria-500 dark:ring-primaria-500'
          : 'border-slate-200 hover:border-primaria-200 dark:border-slate-800 dark:hover:border-primaria-800',
        className,
      )}
    >
      {children}
    </Elemento>
  )
}
