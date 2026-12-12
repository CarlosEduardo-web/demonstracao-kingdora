/// <reference types="vitest/config" />
import { existsSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { atributoTema, gerarHead, verificarConfiguracao } from './src/config/aplicar-marca.ts'
import { conteudo } from './src/config/conteudo.ts'
import { marca } from './src/config/marca.ts'
import { rotasPublicas } from './src/config/rotas-publicas.ts'

const pastaPublica = fileURLToPath(new URL('./public', import.meta.url))

/**
 * Aplica a identidade visual de src/config/marca.ts e o SEO de src/config/conteudo.ts
 * no index.html: cores, fontes, favicon, título, Open Graph e dados estruturados.
 * Como é HTML estático, buscadores e redes sociais leem tudo sem executar JavaScript.
 */
function pluginMarca(urlSite: string): Plugin {
  return {
    name: 'landing-marca',
    buildStart() {
      if (process.env.VITEST) return
      const avisos = verificarConfiguracao(marca, conteudo)

      const arquivos = [marca.favicon, marca.logo?.src, conteudo.hero.imagem?.src, conteudo.sobre.imagem?.src, conteudo.seo.imagemSocial]
      for (const arquivo of arquivos) {
        if (arquivo?.startsWith('/') && !existsSync(`${pastaPublica}${arquivo}`)) {
          avisos.push(`Arquivo não encontrado em public: ${arquivo}`)
        }
      }

      for (const aviso of avisos) this.warn(aviso)
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html
          .replace('<html lang="pt-BR">', `<html lang="pt-BR"${atributoTema(marca)}>`)
          .replace('</head>', `${gerarHead(marca, conteudo, urlSite)}\n  </head>`)
      },
    },
  }
}

/** Gera robots.txt e sitemap.xml no build, a partir de VITE_SITE_URL. */
function seoEstatico(urlSite: string): Plugin {
  return {
    name: 'landing-seo-estatico',
    apply: 'build',
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /']

      if (urlSite) {
        const urls = rotasPublicas.map((rota) => `  <url><loc>${urlSite}${rota}</loc></url>`).join('\n')
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        })
        robots.push('', `Sitemap: ${urlSite}/sitemap.xml`)
      } else {
        this.warn('VITE_SITE_URL não definida: sitemap.xml e links canônicos não foram gerados.')
      }

      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `${robots.join('\n')}\n` })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // loadEnv também lê as variáveis definidas no painel da Vercel (process.env)
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const urlSite = (env.VITE_SITE_URL ?? '').replace(/\/$/, '')

  return {
    plugins: [react(), tailwindcss(), pluginMarca(urlSite), seoEstatico(urlSite)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/testes/setup.ts'],
    },
  }
})
