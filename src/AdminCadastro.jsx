import React, { useState } from 'react';
import './AdminCadastro.css';

export default function AdminCadastro({ onBackToLogin }) {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    senha: "",
    confirmarSenha: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.senha !== form.confirmarSenha) {
      alert("As senhas não conferem!");
      return;
    }

    console.log("Admin cadastrado:", form);
    alert("Administrador cadastrado com sucesso!");
  };

  return (
    <div className="admin-cadastro-container">
      <form onSubmit={handleSubmit} className="admin-cadastro-form">
        <img src="/LogoCERTA.png" alt="Logo" className="logo" />
        <h2 className="admin-cadastro-title">Cadastro de Administrador</h2>

        <div className="form-group">
          <label className="form-label">Nome</label>
          <input
            type="text"
            name="nome"
            value={form.nome}
            onChange={handleChange}
            required
            className="form-input"
            placeholder="Digite seu nome"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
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
            required
            className="form-input"
            placeholder="Digite sua senha"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Confirmar Senha</label>
          <input
            type="password"
            name="confirmarSenha"
            value={form.confirmarSenha}
            onChange={handleChange}
            required
            className="form-input"
            placeholder="Confirme sua senha"
          />
        </div>

        <button type="submit" className="admin-cadastro-button">
          Cadastrar
        </button>
        
        <button 
          type="button" 
          onClick={onBackToLogin}
          className="admin-login-link"
        >
          Já tem conta? Faça login
        </button>
      </form>
    </div>
  );
}