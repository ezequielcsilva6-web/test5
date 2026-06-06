const state = {
  profissionais: [
    {
      id: 1,
      nome: 'Lucas Santos',
      especialidade: 'Cortes masculinos',
      telefone: '(11) 99999-0001',
      ativo: true,
      servicos: [
        { id: 1, nome: 'Corte Clássico', preco: 55, descricao: 'Corte com máquina e acabamento à tesoura.' },
        { id: 2, nome: 'Fade Simples', preco: 65, descricao: 'Degradê suave com acabamento escovado.' }
      ]
    },
    {
      id: 2,
      nome: 'Renata Melo',
      especialidade: 'Barba e design',
      telefone: '(11) 98888-0002',
      ativo: true,
      servicos: [
        { id: 3, nome: 'Barba Premium', preco: 40, descricao: 'Barba com contorno e hidratação facial.' },
        { id: 4, nome: 'Corte Skin Fade', preco: 75, descricao: 'Fade alto com laterais raspadas.' }
      ]
    }
  ],
  servicos: [
    { id: 1, nome: 'Corte Clássico', preco: 55, descricao: 'Corte com máquina e acabamento à tesoura.', profissional_id: 1 },
    { id: 2, nome: 'Fade Simples', preco: 65, descricao: 'Degradê suave com acabamento escovado.', profissional_id: 1 },
    { id: 3, nome: 'Barba Premium', preco: 40, descricao: 'Barba com contorno e hidratação facial.', profissional_id: 2 },
    { id: 4, nome: 'Corte Skin Fade', preco: 75, descricao: 'Fade alto com laterais raspadas.', profissional_id: 2 }
  ],
  clientes: [
    { id: 1, nome: 'Cliente Demo', email: 'demo@barbearia.com', telefone: '(11) 90000-0000' }
  ],
  usuarios: [
    { id: 1, nome: 'Cliente Demo', email: 'demo@barbearia.com', telefone: '(11) 90000-0000', senha: '123456', perfil: 'cliente', cliente_id: 1 }
  ],
  agendamentos: [
    {
      id: 1,
      data: new Date(new Date().setHours(10, 0, 0, 0)).toISOString(),
      cliente_id: 1,
      servico_id: 1,
      profissional_id: 1,
      observacao: 'Chegar 10 minutos antes',
      status: 'confirmado'
    }
  ],
  nextId: {
    cliente: 2,
    usuario: 2,
    agendamento: 2
  }
};

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

function findProfissional(id) {
  return state.profissionais.find(p => p.id === Number(id));
}

function findServico(id) {
  return state.servicos.find(s => s.id === Number(id));
}

function findCliente(id) {
  return state.clientes.find(c => c.id === Number(id));
}

function attachRelations(agendamento) {
  const data = { ...agendamento };
  data.cliente = findCliente(data.cliente_id) || { id: data.cliente_id, nome: 'Cliente' };
  data.servico = findServico(data.servico_id) || { id: data.servico_id, nome: 'Serviço' };
  data.profissional = findProfissional(data.profissional_id) || { id: data.profissional_id, nome: 'Profissional' };
  return data;
}

export async function listarProfissionais() {
  await delay(150);
  return state.profissionais.map(prof => ({
    ...prof,
    servicos: prof.servicos || state.servicos.filter(s => s.profissional_id === prof.id)
  }));
}

export async function listarClientes() {
  await delay(150);
  return [...state.clientes];
}

export async function listarAgendamentos(data) {
  await delay(150);
  return state.agendamentos
    .filter(ag => ag.data.startsWith(data))
    .map(attachRelations);
}

export async function listarAgendamentosPorProfissional(data, profissional_id) {
  await delay(150);
  return state.agendamentos
    .filter(ag => ag.data.startsWith(data) && Number(ag.profissional_id) === Number(profissional_id) && ag.status !== 'cancelado')
    .map(attachRelations);
}

export async function listarServicos() {
  await delay(150);
  return state.servicos.map(servico => ({
    ...servico,
    profissional: findProfissional(servico.profissional_id)
  }));
}

export async function criarAgendamento(dados) {
  await delay(150);
  const novo = {
    id: state.nextId.agendamento++,
    ...dados,
    status: 'confirmado'
  };
  state.agendamentos.push(novo);
  return { message: 'Agendamento cadastrado com sucesso!', agendamento: attachRelations(novo) };
}

export async function cancelarAgendamento(id) {
  await delay(150);
  const agendamento = state.agendamentos.find(ag => Number(ag.id) === Number(id));
  if (!agendamento) {
    return { error: 'Agendamento não encontrado.' };
  }
  agendamento.status = 'cancelado';
  return { message: 'Agendamento cancelado com sucesso.' };
}

export async function login({ email, senha }) {
  await delay(150);
  const usuario = state.usuarios.find(u => u.email === email && u.senha === senha);
  if (!usuario) {
    return { error: 'E-mail ou senha inválidos. Tente novamente.' };
  }
  return {
    usuario: {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      telefone: usuario.telefone,
      perfil: usuario.perfil,
      cliente_id: usuario.cliente_id
    }
  };
}

export async function registrarUsuario({ nome, email, telefone, senha }) {
  await delay(150);
  const existente = state.usuarios.find(u => u.email === email);
  if (existente) {
    return { error: 'E-mail já cadastrado.' };
  }
  const clienteId = state.nextId.cliente++;
  const usuarioId = state.nextId.usuario++;
  const novoCliente = { id: clienteId, nome, email, telefone };
  state.clientes.push(novoCliente);
  const novoUsuario = {
    id: usuarioId,
    nome,
    email,
    telefone,
    senha,
    perfil: 'cliente',
    cliente_id: clienteId
  };
  state.usuarios.push(novoUsuario);
  return {
    message: 'Usuário cadastrado com sucesso. Faça login para continuar.',
    usuario: {
      id: novoUsuario.id,
      nome: novoUsuario.nome,
      email: novoUsuario.email,
      telefone: novoUsuario.telefone,
      perfil: novoUsuario.perfil,
      cliente_id: novoUsuario.cliente_id
    }
  };
}
