import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await login({ email, senha });
    if (res.usuario) {
      localStorage.setItem('usuario', JSON.stringify(res.usuario));
      alert('Bem-vindo! Você entrou no sistema da barbearia.');
      navigate('/');
    } else {
      alert(res.error || 'Credenciais inválidas. Tente novamente.');
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-panel">
        <h2>Login</h2>
        <p>Entre com email e senha para acessar seu painel.</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <input type="email" placeholder="Email" onChange={e => setEmail(e.target.value)} required />
          <input type="password" placeholder="Senha" onChange={e => setSenha(e.target.value)} required />
          <button type="submit">Entrar</button>
          <p>Não tem conta? <Link to="/register">Cadastre-se</Link></p>
        </form>
      </div>
    </section>
  );
}