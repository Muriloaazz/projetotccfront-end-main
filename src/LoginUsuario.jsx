import React, { useState } from "react";
import './LoginUsuario.css';
import CadastroUsuario from './Cadastro.jsx';
import AdminArea from './AdminArea.jsx';

export default function LoginUsuario() {
  const [showCadastro, setShowCadastro] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [form, setForm] = useState({
    email: "",
    senha: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login:", form);
    alert("Login realizado!");
  };

  if (showCadastro) {
    return <CadastroUsuario onBackToLogin={() => setShowCadastro(false)} />;
  }

  if (showAdmin) {
    return <AdminArea onBack={() => setShowAdmin(false)} />;
  }

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <img src="/LogoCERTA.png" alt="Logo" className="logo" />
        <h2 className="login-title">Login</h2>
        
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

        <button type="submit" className="login-button">
          Entrar
        </button>
        
        <button 
          type="button" 
          onClick={() => setShowCadastro(true)}
          className="cadastro-link"
        >
          Não tem conta? Cadastre-se
        </button>
        
        <button 
          type="button" 
          onClick={() => setShowAdmin(true)}
          className="admin-button"
        >
          Administrador
        </button>
      </form>
    </div>
  );
}