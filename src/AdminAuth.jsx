import React, { useState } from 'react';
import './AdminAuth.css';

const AdminAuth = ({ onAuthorized, onBack }) => {
  const [authCode, setAuthCode] = useState('');
  const [error, setError] = useState('');

  const ADMIN_CODE = 'ADMIN2024'; // Código de autorização

  const handleSubmit = (e) => {
    e.preventDefault();
    if (authCode === ADMIN_CODE) {
      onAuthorized();
    } else {
      setError('Código de autorização inválido');
      setAuthCode('');
    }
  };

  return (
    <div className="admin-auth-container">
      <div className="admin-auth-form">
        <h2 className="admin-auth-title">Acesso Administrativo</h2>
        <p className="admin-auth-subtitle">Digite o código de autorização</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Código de Autorização:</label>
            <input
              type="password"
              className="form-input"
              value={authCode}
              onChange={(e) => setAuthCode(e.target.value)}
              placeholder="Digite o código"
              required
            />
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <button type="submit" className="auth-button">
            Verificar Acesso
          </button>
          
          <button 
            type="button" 
            onClick={onBack}
            className="back-button"
          >
            Voltar
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminAuth;