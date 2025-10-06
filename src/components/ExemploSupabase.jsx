import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'

function ExemploSupabase() {
  const [usuarios, setUsuarios] = useState([])

  // Buscar dados
  const buscarUsuarios = async () => {
    const { data, error } = await supabase
      .from('Cadastro')
      .select('*')
    
    if (error) console.error('Erro:', error)
    else setUsuarios(data)
  }

  // Inserir dados
  const inserirUsuario = async (usuario) => {
    const { data, error } = await supabase
      .from('Cadastro')
      .insert([usuario])
    
    if (error) console.error('Erro:', error)
    else buscarUsuarios()
  }

  useEffect(() => {
    buscarUsuarios()
  }, [])

  return (
    <div>
      <h2>Usuários</h2>
      {usuarios.map(user => (
        <div key={user.IdCliente}>
          {user.Nome} - {user.Email}
        </div>
      ))}
    </div>
  )
}

export default ExemploSupabase