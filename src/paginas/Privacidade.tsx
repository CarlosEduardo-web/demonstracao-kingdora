import { Seo } from '@/componentes/seo/Seo'
import { Container } from '@/componentes/ui/Container'
import { conteudo } from '@/config/conteudo'

// MODELO GENÉRICO. Revise com o cliente (e, se possível, com um advogado)
// antes de publicar: a política precisa refletir o uso real dos dados.
export default function Privacidade() {
  const { empresa } = conteudo
  const nome = empresa.razaoSocial || empresa.nome

  return (
    <>
      <Seo titulo="Política de privacidade" descricao={`Como ${empresa.nome} trata os dados pessoais enviados por este site.`} />

      <Container className="max-w-3xl py-16 sm:py-24">
        <h1 className="text-4xl font-extrabold tracking-tight">Política de privacidade</h1>

        <div className="mt-8 space-y-6 text-slate-700 dark:text-slate-300 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-900 dark:[&_h2]:text-white">
          <p>
            Esta política explica como {nome}
            {empresa.documento && ` (${empresa.documento})`} coleta e utiliza os dados pessoais enviados por meio deste
            site, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
          </p>

          <h2>Quais dados coletamos</h2>
          <p>
            Nome, e-mail, telefone e mensagem informados no formulário de contato, além da página de origem e de
            parâmetros de campanha (como utm_source) presentes no endereço acessado.
          </p>

          <h2>Para que usamos</h2>
          <p>Exclusivamente para responder ao seu contato e enviar as informações ou propostas solicitadas.</p>

          <h2>Compartilhamento e armazenamento</h2>
          <p>
            Os dados ficam armazenados em serviço de banco de dados contratado para esse fim e não são vendidos ou
            compartilhados com terceiros para outras finalidades.
          </p>

          <h2>Seus direitos</h2>
          <p>
            Você pode solicitar acesso, correção ou exclusão dos seus dados a qualquer momento
            {empresa.email && (
              <>
                {' '}
                pelo e-mail{' '}
                <a href={`mailto:${empresa.email}`} className="font-medium text-primaria-700 underline underline-offset-4 dark:text-primaria-300">
                  {empresa.email}
                </a>
              </>
            )}
            .
          </p>
        </div>
      </Container>
    </>
  )
}
