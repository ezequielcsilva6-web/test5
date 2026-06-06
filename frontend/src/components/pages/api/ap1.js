const API_URL = import.meta.env.VITE_API_URL?.trim();

if (!API_URL && import.meta.env.MODE === 'production') {
  throw new Error('VITE_API_URL não configurada em produção. Defina a variável de ambiente no Vercel.');
}

const BASE_API_URL = API_URL || 'http://localhost:3001';

export async function listarAgendamentos(data) {
  const res = await fetch(`${BASE_API_URL}/agendamentos?data=${data}`);
  return res.json();
}

export async function criarAgendamento(dados) {
  const res = await fetch(`${API_URL}/agendamentos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados)
  });
  return res.json();
}

export async function login(dados) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados)
  });
  return res.json();
}
