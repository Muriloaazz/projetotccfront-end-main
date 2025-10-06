import React, { useState } from 'react';
import './AdminLogin.css';
import AdminCadastro from './AdminCadastro.jsx';
import AdminHome from './AdminHome.jsx';

export default function AdminLogin({ onBack }) {
  const [showCadastro, setShowCadastro] = useState(false);
  const [showHome, setShowHome] = useState(false);
  const [form, setForm] = useState({
    email: "",
    senha: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Admin:", form);
    setShowHome(true);
  };

  if (showCadastro) {
    return <AdminCadastro onBackToLogin={() => setShowCadastro(false)} />;
  }

  if (showHome) {
    return <AdminHome onBack={() => setShowHome(false)} />;
  }

  return (
    <div className="admin-login-container">
      <form onSubmit={handleSubmit} className="admin-login-form">
        <img src="/LogoCERTA.png" alt="Logo" className="logo" />
        <h2 className="admin-login-title">Login Administrador</h2>
        
        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="form-input"
            placeholder="Digite seu email"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Senha</label>
          <input
            type="password"
            name="senha"
            value={form.senha}
            onChange={handleChange}
            className="form-input"
            placeholder="Digite sua senha"
          />
        </div>

        <button type="submit" className="admin-login-button">
          Entrar
        </button>
        
        <button 
          type="button" 
          onClick={() => setShowCadastro(true)}
          className="admin-cadastro-link"
        >
          Não tem conta? Cadastre-se
        </button>
        
        <button 
          type="button" 
          onClick={onBack}
          className="back-to-user-button"
        >
          Voltar para Login de Usuário
        </button>
      </form>
    </div>
  );
}