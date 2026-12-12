/** Junta classes CSS, ignorando valores falsos. Ex.: cn('a', ativo && 'b') */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
