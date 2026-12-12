import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { LinkDestino } from './LinkDestino'

type Variante = 'primario' | 'secundario' | 'fantasma' | 'claro' | 'whatsapp'
type Tamanho = 'sm' | 'md' | 'lg'

type EstiloBotao = {
  variante?: Variante
  tamanho?: Tamanho
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-botao font-semibold whitespace-nowrap ' +
  'transition-[background-color,color,box-shadow,transform,border-color] duration-200 ease-suave ' +
  'hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] ' +
  'disabled:pointer-events-none disabled:opacity-50'

// Todas as cores vêm de src/config/marca.ts (via variáveis CSS)
const variantes: Record<Variante, string> = {
  primario: 'bg-primaria text-sobre-primaria shadow-marca hover:bg-primaria-600',
  secundario:
    'border border-slate-300 bg-white text-slate-900 hover:border-primaria-300 hover:bg-primaria-50 ' +
    'dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800',
  fantasma: 'text-primaria-700 hover:bg-primaria-50 dark:text-primaria-300 dark:hover:bg-slate-800',
  claro: 'bg-white text-primaria-800 shadow-marca hover:bg-primaria-50',
  // Verde escuro do WhatsApp com contraste AA para texto branco
  whatsapp: 'bg-[#15803d] text-white shadow-marca hover:bg-[#166534]',
}

const tamanhos: Record<Tamanho, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-7 text-base',
}

function classes({ variante = 'primario', tamanho = 'md' }: EstiloBotao, extra?: string) {
  return cn(base, variantes[variante], tamanhos[tamanho], extra)
}

/** Botão de ação (formulários, interações). */
export function Botao({
  variante,
  tamanho,
  className,
  type = 'button',
  ...props
}: ComponentPropsWithoutRef<'button'> & EstiloBotao) {
  return <button type={type} className={classes({ variante, tamanho }, className)} {...props} />
}

type BotaoLinkProps = EstiloBotao & {
  href: string
  children: ReactNode
  className?: string
  mensagemWhatsApp?: string
  onClick?: () => void
}

/** Link com aparência de botão. Aceita '#secao', '/pagina', URL externa ou 'whatsapp'. */
export function BotaoLink({ variante, tamanho, className, ...props }: BotaoLinkProps) {
  return <LinkDestino className={classes({ variante, tamanho }, className)} {...props} />
}
