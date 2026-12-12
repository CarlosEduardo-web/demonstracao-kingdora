/** Indicador exibido enquanto uma página é carregada sob demanda. */
export function Carregando() {
  return (
    <output className="flex min-h-[50vh] items-center justify-center">
      <span
        aria-hidden="true"
        className="size-8 animate-spin rounded-full border-4 border-primaria-200 border-t-primaria"
      />
      <span className="sr-only">Carregando…</span>
    </output>
  )
}
