/** Primeiro item focável da página: permite ao teclado pular direto para o conteúdo. */
export function LinkPularConteudo() {
  return (
    <a
      href="#conteudo"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-botao focus:bg-primaria focus:px-5 focus:py-3 focus:font-semibold focus:text-sobre-primaria focus:shadow-lg"
    >
      Pular para o conteúdo
    </a>
  )
}
