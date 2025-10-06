import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'

function SupabaseTest() {
  const [status, setStatus] = useState('Testando...')
  const [error, setError] = useState(null)

  useEffect(() => {
    testSupabase()
  }, [])

  const testSupabase = async () => {
    try {
      // Teste de conexão básica
      const { data, error } = await supabase.auth.getSession()
      
      if (error) {
        setError(error.message)
        setStatus('❌ Erro na conexão')
      } else {
        setStatus('✅ Supabase conectado!')
        setError('Agora execute o SQL no painel do Supabase para criar as tabelas')
      }
    } catch (err) {
      setError(err.message)
      setStatus('❌ Falha na conexão')
    }
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h3>Status do Supabase</h3>
      <p>{status}</p>
      {error && <p style={{ color: 'red' }}>Erro: {error}</p>}
      <button onClick={testSupabase}>Testar Novamente</button>
    </div>
  )
}

export default SupabaseTest