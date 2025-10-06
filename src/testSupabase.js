import { supabase } from './supabaseClient.js'

// Teste de conexão com Supabase
export const testConnection = async () => {
  try {
    const { data, error } = await supabase
      .from('Cadastro')
      .select('count', { count: 'exact', head: true })
    
    if (error) {
      console.error('Erro na conexão:', error)
      return false
    }
    
    console.log('✅ Conexão com Supabase OK')
    return true
  } catch (err) {
    console.error('❌ Falha na conexão:', err)
    return false
  }
}