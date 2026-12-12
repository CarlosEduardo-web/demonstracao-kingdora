# Orbitalis Tecnologia

Landing page criada a partir do modelo `landing-page`. O modelo é neutro: a marca, os textos e os contatos do cliente ficam em **dois arquivos de configuração**, sem precisar editar componentes.

**Tecnologias:** Vite 8, React 19, TypeScript 7, Tailwind CSS 4, Motion, React Router 8, Supabase. Publicação na Vercel.

## Começar

```powershell
npm install
copy .env.example .env.local
npm run dev
```

Abra http://localhost:5173.

## Onde personalizar

| Arquivo | O que controla |
|---|---|
| `src/config/marca.ts` | **Identidade visual:** nome, logotipo, favicon, cores, fontes, cantos, botões, sombras, tema claro/escuro |
| `src/config/conteudo.ts` | **Textos e contatos:** empresa, WhatsApp, redes sociais, SEO, cabeçalho, hero, seções (e a ordem delas), rodapé |
| `public/marca/` | Arquivos do logotipo e do favicon |
| `public/imagens/` | Imagens do hero e da seção "Sobre" |

Para ver todos os campos com explicação, consulte `src/config/tipos.ts`. O editor também mostra as opções ao digitar.

### Identidade visual (`marca.ts`)

- **Cores:** informe só `primaria` e `destaque` em hexadecimal. O site gera os tons claros e escuros sozinho, e `textoSobrePrimaria: 'auto'` escolhe branco ou preto para manter o contraste mínimo de acessibilidade (WCAG 4.5:1).
- **Fontes:** `nome: null` usa a fonte do sistema, que é mais rápida. Para usar o Google Fonts, informe o nome exato e os pesos, por exemplo `{ nome: 'Poppins', pesos: [600, 700] }`.
- **Logotipo:** use `logo: null` para mostrar só o nome. Com `mostrarNomeAoLado: false`, aparece só a imagem.
- **Estilo:**
  - `arredondamento`: `reto`, `suave` ou `arredondado`
  - `botoes`: `reto`, `suave` ou `pilula`
  - `sombras`: `nenhuma`, `suaves` ou `marcadas`
  - `tema`: `claro`, `escuro` ou `sistema`

O plugin `landing-marca` (em `vite.config.ts`) transforma essas escolhas em variáveis CSS e no `<head>` do HTML. Nos componentes, as cores são usadas por classes como `bg-primaria`, `text-primaria-700`, `rounded-marca`, `rounded-botao` e `shadow-marca`.

### Seções (`conteudo.ts`)

```ts
secoes: ['beneficios', 'servicos', 'sobre', 'depoimentos', 'chamada', 'faq', 'contato'],
```

Remova um item para esconder a seção, ou mude a ordem para reordenar. O hero é sempre o primeiro. Os links do menu e do rodapé que apontam para seções escondidas somem automaticamente.

### Destinos de links

Os botões e links da configuração aceitam:
- `'#contato'`: uma seção da página
- `'/privacidade'`: uma página interna
- `'https://...'`: um site externo, que abre em nova aba
- `'whatsapp'`: o WhatsApp do cliente, já com a mensagem padrão

## WhatsApp

Configure em `conteudo.ts > whatsapp`:
- `numero`: só dígitos, com DDI e DDD, por exemplo `5511912345678`. Deixe vazio para esconder todos os botões de WhatsApp.
- `mensagemPadrao`: o texto que já vem escrito na conversa.
- `botaoFlutuante`: liga ou desliga o botão fixo no canto da tela.

Os botões de cada serviço abrem o WhatsApp citando o serviço escolhido. O modelo vem com um número de exemplo (`5500000000000`, DDD inexistente), e o build avisa enquanto ele não for trocado.

## Formulário de leads (Supabase)

O formulário coleta nome, e-mail, telefone (que é formatado enquanto a pessoa digita) e mensagem, além do consentimento exigido pela LGPD. Também guarda a página de origem e os parâmetros de campanha (`utm_source`, `utm_campaign` etc.), para saber de qual anúncio veio cada contato. Um campo invisível bloqueia robôs simples.

Em `conteudo.ts > contato.formulario`, cada campo extra pode ser `obrigatorio`, `opcional` ou `oculto`.

Para ativar o envio:
1. Crie um projeto em https://supabase.com.
2. No painel, clique em **Connect** e copie a **Project URL** e a **Publishable key** para o `.env.local`.
3. Abra **SQL Editor**, cole o conteúdo de `supabase/schema.sql` e clique em **Run**. Isso cria a tabela `leads` com RLS: visitantes só podem inserir.
4. Reinicie o `npm run dev`. Os leads aparecem em **Table Editor → leads**.

Sem o Supabase configurado, o formulário avisa que o envio não está ativo e oferece o WhatsApp.

> Nunca use a chave secreta (`sb_secret_...` ou `service_role`) no site: toda variável `VITE_` fica visível para os visitantes.

## SEO e acessibilidade

- O título, a descrição, o favicon, as cores, o Open Graph e os dados estruturados (empresa e perguntas frequentes no formato schema.org) são gravados **no próprio HTML** durante o build. Assim, Google e redes sociais leem tudo sem precisar executar JavaScript.
- Com `VITE_SITE_URL` definida, o build gera o link canônico, `sitemap.xml` e `robots.txt`.
- Para compartilhamento em redes sociais, coloque uma imagem de 1200x630 em `public/` e informe o caminho em `seo.imagemSocial`.
- **Acessibilidade:**
  - Link "Pular para o conteúdo" e estrutura semântica.
  - Foco levado até a seção ao navegar pelo menu, e menu que fecha com Esc.
  - Perguntas frequentes com `aria-expanded`.
  - Formulário com erros anunciados e foco no primeiro campo com problema.
  - Contraste automático nos botões e animações reduzidas para quem configurou isso no sistema.
  - O lint verifica as regras `jsx-a11y`.

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Verifica os tipos e gera o site em `dist/`, mostrando avisos da configuração |
| `npm run preview` | Serve o `dist/` localmente |
| `npm run lint` | Análise de código e acessibilidade |
| `npm run test` | Testes automatizados |
| `npm run verificar` | Lint, testes e build. Rode antes de publicar |

## Estrutura

```
src/
├── config/
│   ├── marca.ts            identidade visual        ← edite
│   ├── conteudo.ts         textos e contatos        ← edite
│   ├── tipos.ts            formato e opções de cada campo
│   ├── aplicar-marca.ts    gera CSS e <head> a partir da configuração
│   └── rotas-publicas.ts   páginas do sitemap
├── secoes/                 Hero, Beneficios, Servicos, Sobre, Depoimentos, Chamada, Faq, Contato
├── componentes/
│   ├── ui/                 Botao, BotaoLink, LinkDestino, Cartao, Secao, Campo, Icone, Logo, Container
│   ├── layout/             Cabecalho, Rodape, BotaoWhatsAppFlutuante, LayoutPrincipal
│   ├── formularios/        FormularioLead
│   ├── animacao/           Revelar
│   └── seo/                Seo
├── paginas/                Inicio (monta as seções), Privacidade, NaoEncontrada
├── lib/                    whatsapp, utm, telefone, secoes, supabase, seo, cn
└── servicos/leads.ts       gravação no Supabase
```

## Publicar na Vercel

1. Envie o projeto para um repositório no GitHub, GitLab ou Bitbucket e importe-o em https://vercel.com/new. O Vite é detectado automaticamente.
2. Em **Settings → Environment Variables**, cadastre `VITE_SITE_URL`, `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY`.
3. Faça o deploy e conecte o domínio do cliente em **Settings → Domains**.

---

# Checklist: nova landing page para um cliente

**1. Criar o projeto**, a partir da pasta `KINGDORA-PROJETOS`:

```powershell
powershell -ExecutionPolicy Bypass -File .\ferramentas\novo-projeto.ps1 -Nome cliente-nome -Titulo "Nome do Cliente" -Modelo landing-page -Commit
cd .\projetos\cliente-nome
npm install
copy .env.example .env.local
npm run dev
```

**2. Coletar com o cliente**
- [ ] Logotipo em SVG ou PNG transparente, e o favicon
- [ ] Cores da marca (hexadecimal) e fontes, se houver
- [ ] Textos: proposta de valor, serviços, história, números
- [ ] Depoimentos reais, com autorização
- [ ] Perguntas frequentes
- [ ] Telefone, WhatsApp, e-mail, endereço, horário, redes sociais, razão social e CNPJ
- [ ] Fotos: hero (cerca de 1280x1040) e "Sobre" (cerca de 1120x960), de preferência em WebP
- [ ] Imagem para redes sociais (1200x630)
- [ ] Domínio

**3. Configurar**
- [ ] `public/marca/`: trocar `logo.svg` e `favicon.svg`
- [ ] `src/config/marca.ts`: nome, logo, cores, fontes e estilo
- [ ] `src/config/conteudo.ts`: todos os textos, contatos, **número do WhatsApp** e ordem das seções
- [ ] `public/imagens/`: trocar as ilustrações de exemplo e atualizar `alt`, `largura` e `altura`
- [ ] `src/paginas/Privacidade.tsx`: revisar a política com o cliente
- [ ] Supabase: criar o projeto, rodar `supabase/schema.sql` e preencher o `.env.local`

**4. Conferir**
- [ ] `npm run verificar` passa sem erros, e o build não mostra avisos de configuração
- [ ] Testar no celular: menu, botões de WhatsApp e envio de um lead de teste
- [ ] Ler todos os textos procurando restos de exemplo ("Descreva aqui", "exemplo")

**5. Publicar**
- [ ] Projeto na Vercel com as 3 variáveis de ambiente
- [ ] Domínio conectado e `VITE_SITE_URL` com o endereço final
- [ ] Enviar o `sitemap.xml` no Google Search Console
