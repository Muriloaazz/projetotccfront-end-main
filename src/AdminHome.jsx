import React, { useState } from "react";
import "./AdminHome.css";

export default function AdminHome({ onBack }) {
  const [users, setUsers] = useState([
    { id: 1, name: "xxxxx", email: "xxxxx@gmail.com", password: "senha123", active: true },
    { id: 2, name: "xxxxxxxxx", email: "xxxxxxxx@gmail.com", password: "senha456", active: true },
    { id: 3, name: "xxxxxxxxxxx", email: "xxxxxxxxxx@gmail.com", password: "senha789", active: false },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    active: true,
  });

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (user = null) => {
    if (user) {
      setEditingUser(user);
      setFormData(user);
    } else {
      setEditingUser(null);
      setFormData({ name: "", email: "", password: "", active: true });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
    setFormData({ name: "", email: "", password: "", active: true });
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.password) {
      alert("Por favor, preencha todos os campos");
      return;
    }

    if (editingUser) {
      setUsers(users.map((u) => (u.id === editingUser.id ? { ...formData, id: u.id } : u)));
    } else {
      setUsers([...users, { ...formData, id: Date.now() }]);
    }

    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (confirm("Tem certeza que deseja excluir este usuário?")) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  const toggleActive = (id) => {
    setUsers(users.map((u) => (u.id === id ? { ...u, active: !u.active } : u)));
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <div className="header-content">
          <img src="/LogoCERTA.png" alt="Logo" className="logo" />
          <div>
            <h1>Painel Administrativo</h1>
            <p>Gerenciamento de Usuários</p>
          </div>
        </div>
        <button onClick={onBack} className="back-btn">Voltar</button>
      </div>

      <div className="admin-search">
        <div className="search-box">
          <input
            type="text"
            placeholder="Buscar por nome ou email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button onClick={() => handleOpenModal()} className="add-button">
          + Novo Usuário
        </button>
      </div>

      <div className="admin-table">
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th>Senha</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{"•".repeat(user.password.length)}</td>
                <td>
                  <button
                    onClick={() => toggleActive(user.id)}
                    className={`status ${user.active ? "ativo" : "inativo"}`}
                  >
                    {user.active ? "Ativo" : "Inativo"}
                  </button>
                </td>
                <td>
                  <button className="edit" onClick={() => handleOpenModal(user)}>
                    Editar
                  </button>
                  <button className="delete" onClick={() => handleDelete(user.id)}>
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredUsers.length === 0 && <p className="empty">Nenhum usuário encontrado</p>}
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>{editingUser ? "Editar Usuário" : "Novo Usuário"}</h2>
              <button onClick={handleCloseModal} className="close">
                ×
              </button>
            </div>

            <div className="modal-body">
              <label>Nome Completo</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />

              <label>Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />

              <label>Senha</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />

              <label>
                <input
                  type="checkbox"
                  checked={formData.active}
                  onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                />{" "}
                Usuário ativo
              </label>

              <div className="modal-actions">
                <button onClick={handleCloseModal} className="cancel">
                  Cancelar
                </button>
                <button onClick={handleSubmit} className="save">
                  {editingUser ? "Salvar" : "Criar"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
