// Tipos das variáveis de ambiente (https://vite.dev/guide/env-and-mode).
// Não use "import" neste arquivo: isso quebra a extensão dos tipos.

interface ViteTypeOptions {
  strictImportMetaEnv: unknown
}

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string
  readonly VITE_SUPABASE_URL?: string
  readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
