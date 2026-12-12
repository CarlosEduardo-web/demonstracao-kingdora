import { supabase } from '@/lib/supabase'
import { obterUtm } from '@/lib/utm'

export type DadosLead = {
  nome: string
  email: string
  telefone?: string
  mensagem?: string
}

export type ResultadoEnvio =
  | { ok: true }
  | { ok: false; motivo: 'nao-configurado' | 'erro'; mensagem: string }

/** Grava o lead na tabela "leads" (veja supabase/schema.sql), com a origem da visita. */
export async function enviarLead(dados: DadosLead): Promise<ResultadoEnvio> {
  if (!supabase) {
    return {
      ok: false,
      motivo: 'nao-configurado',
      mensagem: 'O envio pelo formulário ainda não está ativo neste ambiente.',
    }
  }

  const { error } = await supabase.from('leads').insert({
    nome: dados.nome,
    email: dados.email,
    telefone: dados.telefone ? dados.telefone.replace(/\D/g, '') : null,
    mensagem: dados.mensagem || null,
    pagina: window.location.pathname,
    ...obterUtm(),
  })

  if (error) {
    if (import.meta.env.DEV) console.error('[Supabase]', error)
    return {
      ok: false,
      motivo: 'erro',
      mensagem: 'Não foi possível enviar agora. Tente de novo em alguns minutos.',
    }
  }

  return { ok: true }
}
