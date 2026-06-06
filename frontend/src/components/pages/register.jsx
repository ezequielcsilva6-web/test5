import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registrarUsuario } from '../services/api';

export default function Register() {
  const [dados, setDados] = useState({ nome: '', email: '', telefone: '', senha: '', confirmarSenha: '' });
  const navigate = useNavigate();

  const handleChange = e => setDados({ ...dados, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (dados.senha !== dados.confirmarSenha) {
      alert('As senhas não coincidem.');
      return;
    }
    const res = await registrarUsuario(dados);
    if (res.usuario) {
      alert('Cadastro realizado com sucesso! Agora faça login.');
      navigate('/login');
    } else {
      alert(res.error || 'Erro ao cadastrar. Verifique os dados e tente novamente.');
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-panel">
        <h2>Cadastro</h2>
        <p>Crie sua conta com nome, email, telefone e senha.</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <input name="nome" placeholder="Nome completo" value={dados.nome} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email" value={dados.email} onChange={handleChange} required />
          <input type="tel" name="telefone" placeholder="Telefone" value={dados.telefone} onChange={handleChange} required />
          <input type="password" name="senha" placeholder="Crie uma senha" value={dados.senha} onChange={handleChange} required />
          <input type="password" name="confirmarSenha" placeholder="Confirme a senha" value={dados.confirmarSenha} onChange={handleChange} required />
          <button type="submit">Cadastrar</button>
          <p>Já tem conta? <Link to="/login">Entrar</Link></p>
        </form>
      </div>
    </section>
  );
}