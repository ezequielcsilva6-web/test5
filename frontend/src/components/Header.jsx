import { Link, useNavigate } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();
  const usuario = JSON.parse(localStorage.getItem('usuario') || 'null');

  const handleLogout = () => {
    localStorage.removeItem('usuario');
    navigate('/login');
  };

  return (
    <header className="site-header">
      <div className="header-brand">
        <span className="logo-mark">B</span>
        <div>
          <strong>Barber Shop</strong>
          <small>Estilo e acabamento</small>
        </div>
      </div>
      <nav>
        <Link to="/">Início</Link>
        <Link to="/profissionais">Profissionais</Link>
        <Link to="/agendar">Agendar</Link>
        <Link to="/agenda">Agenda</Link>
        {usuario && <button type="button" onClick={handleLogout}>Sair</button>}
      </nav>
    </header>
  );
}
