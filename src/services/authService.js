import { supabase } from '../supabaseClient'

export const cadastrarUsuario = async (dados) => {
  const { data, error } = await supabase
    .from('Cadastro')
    .insert([{
      Nome: dados.nome,
      Email: dados.email,
      CPF: dados.cpf || '',
      Telefone: dados.telefone || '',
      DataNascimento: dados.dataNascimento || null,
      Endereco: dados.endereco || ''
    }])
    .select()

  if (error) throw error
  return data
}

export const loginUsuario = async (email, senha) => {
  const { data, error } = await supabase
    .from('Senha')
    .select('*')
    .eq('Email', email)
    .eq('Senha', senha)
    .single()

  if (error) throw error
  return data
}