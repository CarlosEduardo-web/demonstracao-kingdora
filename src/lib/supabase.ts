import { createClient } from '@supabase/supabase-js'

// https://supabase.com/docs/guides/getting-started/quickstarts/reactjs
// Use apenas a chave publicável (sb_publishable_...). Ela pode ir para o navegador;
// a proteção dos dados vem das políticas RLS no banco.
const url = import.meta.env.VITE_SUPABASE_URL
const chavePublicavel = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

/** Cliente do Supabase, ou null enquanto as variáveis não forem configuradas. */
export const supabase = url && chavePublicavel ? createClient(url, chavePublicavel) : null

export const supabaseConfigurado = supabase !== null

if (import.meta.env.DEV && !supabaseConfigurado) {
  console.info(
    '[Supabase] Não configurado. Preencha VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY em .env.local.',
  )
}
