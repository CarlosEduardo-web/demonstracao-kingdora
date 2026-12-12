import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

type CampoBase = {
  rotulo: string
  /** Mensagem de erro. Quando existe, o campo recebe aria-invalid. */
  erro?: string
  /** Texto de ajuda exibido abaixo do campo. */
  dica?: string
}

const estiloCampo =
  'mt-2 block w-full rounded-marca border bg-white px-4 py-3 text-base text-slate-900 ' +
  'placeholder:text-slate-400 transition-[border-color,box-shadow] duration-200 ' +
  'focus:border-primaria focus:ring-4 focus:ring-primaria/20 focus:outline-none ' +
  'dark:bg-slate-900 dark:text-slate-100'

function idDescricao(id: string, erro?: string, dica?: string) {
  if (erro) return `${id}-erro`
  if (dica) return `${id}-dica`
  return undefined
}

function Mensagens({ id, erro, dica }: { id: string; erro?: string; dica?: string }) {
  return (
    <>
      {dica && !erro && (
        <p id={`${id}-dica`} className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {dica}
        </p>
      )}
      {erro && (
        <p id={`${id}-erro`} className="mt-2 text-sm font-medium text-red-700 dark:text-red-400">
          {erro}
        </p>
      )}
    </>
  )
}

function Rotulo({ id, rotulo, obrigatorio, children }: { id: string; rotulo: string; obrigatorio?: boolean; children?: ReactNode }) {
  return (
    <label htmlFor={id} className="block text-sm font-medium">
      {rotulo}
      {obrigatorio ? (
        <span className="text-red-700 dark:text-red-400" aria-hidden="true">
          {' '}
          *
        </span>
      ) : (
        <span className="font-normal text-slate-500 dark:text-slate-400"> (opcional)</span>
      )}
      {children}
    </label>
  )
}

/** Campo de texto acessível: rótulo, dica e erro ligados ao input. */
export function CampoTexto({
  rotulo,
  erro,
  dica,
  className,
  id: idExterno,
  ...props
}: CampoBase & ComponentPropsWithoutRef<'input'>) {
  const idGerado = useId()
  const id = idExterno ?? idGerado

  return (
    <div>
      <Rotulo id={id} rotulo={rotulo} obrigatorio={props.required} />
      <input
        id={id}
        aria-invalid={erro ? true : undefined}
        aria-describedby={idDescricao(id, erro, dica)}
        className={cn(estiloCampo, erro ? 'border-red-600' : 'border-slate-300 dark:border-slate-700', className)}
        {...props}
      />
      <Mensagens id={id} erro={erro} dica={dica} />
    </div>
  )
}

/** Área de texto acessível (mensagens longas). */
export function AreaTexto({
  rotulo,
  erro,
  dica,
  className,
  id: idExterno,
  ...props
}: CampoBase & ComponentPropsWithoutRef<'textarea'>) {
  const idGerado = useId()
  const id = idExterno ?? idGerado

  return (
    <div>
      <Rotulo id={id} rotulo={rotulo} obrigatorio={props.required} />
      <textarea
        id={id}
        rows={4}
        aria-invalid={erro ? true : undefined}
        aria-describedby={idDescricao(id, erro, dica)}
        className={cn(estiloCampo, 'resize-y', erro ? 'border-red-600' : 'border-slate-300 dark:border-slate-700', className)}
        {...props}
      />
      <Mensagens id={id} erro={erro} dica={dica} />
    </div>
  )
}

/** Caixa de seleção com texto (ex.: consentimento LGPD). */
export function CaixaSelecao({
  children,
  erro,
  id: idExterno,
  ...props
}: { children: ReactNode; erro?: string } & Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'children'>) {
  const idGerado = useId()
  const id = idExterno ?? idGerado

  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          aria-invalid={erro ? true : undefined}
          aria-describedby={erro ? `${id}-erro` : undefined}
          className="mt-0.5 size-5 shrink-0 cursor-pointer rounded accent-primaria"
          {...props}
        />
        <label htmlFor={id} className="text-sm text-slate-600 dark:text-slate-300">
          {children}
        </label>
      </div>
      <Mensagens id={id} erro={erro} />
    </div>
  )
}
