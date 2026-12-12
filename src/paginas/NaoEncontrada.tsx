import { Seo } from '@/componentes/seo/Seo'
import { BotaoLink } from '@/componentes/ui/Botao'
import { Container } from '@/componentes/ui/Container'

export default function NaoEncontrada() {
  return (
    <>
      <Seo titulo="Página não encontrada" semIndexar />

      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <p className="font-titulo text-6xl font-black text-primaria-700 dark:text-primaria-300">404</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Página não encontrada</h1>
        <p className="mt-4 max-w-md text-slate-600 dark:text-slate-300">O endereço pode ter mudado ou não existe mais.</p>
        <BotaoLink href="/" className="mt-8">
          Voltar para o início
        </BotaoLink>
      </Container>
    </>
  )
}
