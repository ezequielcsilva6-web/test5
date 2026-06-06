import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './components/pages/home';
import Agendar from './components/pages/agendar';
import Agenda from './components/pages/agenda';
import Clientes from './components/pages/clientes';
import Profissionais from './components/pages/profissionais';
import Login from './components/pages/login';
import Register from './components/pages/register';
import Header from './components/Header';

const isAuthenticated = () => !!localStorage.getItem('usuario');

function RequireAuth({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      {isAuthenticated() && <Header />}
      <Routes>
        <Route path="/" element={<RequireAuth><Home /></RequireAuth>} />
        <Route path="/agendar" element={<RequireAuth><Agendar /></RequireAuth>} />
        <Route path="/agenda" element={<RequireAuth><Agenda /></RequireAuth>} />
        <Route path="/clientes" element={<RequireAuth><Clientes /></RequireAuth>} />
        <Route path="/profissionais" element={<RequireAuth><Profissionais /></RequireAuth>} />
        <Route path="/login" element={isAuthenticated() ? <Navigate to="/" replace /> : <Login />} />
        <Route path="/register" element={isAuthenticated() ? <Navigate to="/" replace /> : <Register />} />
        <Route path="*" element={<Navigate to={isAuthenticated() ? '/' : '/login'} replace />} />
      </Routes>
    </BrowserRouter>
  );
}
