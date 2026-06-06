import { useEffect, useMemo, useState } from 'react';
import { criarAgendamento, listarAgendamentosPorProfissional, listarProfissionais, listarServicos } from '../services/api';

export default function Agendar() {
  const usuario = JSON.parse(localStorage.getItem('usuario') || 'null');
  const [servicos, setServicos] = useState([]);
  const [profissionais, setProfissionais] = useState([]);
  const [dados, setDados] = useState({ cliente_id: usuario?.cliente_id || '', servico_id: '', profissional_id: '', data: '', horario: '', observacao: '' });
  const [agendamentos, setAgendamentos] = useState([]);
  const [loadingHorario, setLoadingHorario] = useState(false);

  useEffect(() => {
    listarServicos().then(setServicos);
    listarProfissionais().then(setProfissionais);
  }, []);

  useEffect(() => {
    if (!dados.data || !dados.profissional_id) {
      setAgendamentos([]);
      return;
    }
    setLoadingHorario(true);
    listarAgendamentosPorProfissional(dados.data, dados.profissional_id)
      .then(setAgendamentos)
      .finally(() => setLoadingHorario(false));
  }, [dados.data, dados.profissional_id]);

  const horariosDisponiveis = useMemo(() => {
    const lista = [];
    for (let hora = 9; hora <= 18; hora += 0.5) {
      const h = Math.floor(hora);
      const m = hora % 1 === 0 ? 0 : 30;
      lista.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
    }
    return lista;
  }, []);

  const agendamentosPorHorario = useMemo(() => {
    return agendamentos.reduce((acc, ag) => {
      const dataObj = new Date(ag.data);
      const horario = `${String(dataObj.getHours()).padStart(2, '0')}:${String(dataObj.getMinutes()).padStart(2, '0')}`;
      acc[horario] = acc[horario] || [];
      acc[horario].push(ag);
      return acc;
    }, {});
  }, [agendamentos]);

  const handleChange = e => setDados({ ...dados, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const payload = {
      cliente_id: Number(dados.cliente_id),
      servico_id: Number(dados.servico_id),
      profissional_id: Number(dados.profissional_id),
      data: `${dados.data}T${dados.horario}:00`,
      observacao: dados.observacao || ''
    };
    const res = await criarAgendamento(payload);
    alert(res.message || res.error || 'Agendamento criado com sucesso!');
  };

  const profissionalSize = Math.min(Math.max(profissionais.length + 1, 2), 4);

  return (
    <main className="page form-card agendar-page">
      <div className="page-header">
        <span>Agenda</span>
        <h2>Agendar um corte</h2>
        <p>Preencha os dados abaixo para reservar seu horário com nosso time de barbeiros.</p>
      </div>

      <form onSubmit={handleSubmit} className="agendar-form">
        <div className="form-grid">
          <label className="field">
            <span>Cliente ID</span>
            <input
              name="cliente_id"
              placeholder="ID do cliente"
              value={dados.cliente_id}
              onChange={handleChange}
              required
            />
          </label>

          <label className="field">
            <span>Escolha o serviço</span>
            <select name="servico_id" value={dados.servico_id} onChange={handleChange} required>
              <option value="">Selecione um corte ou serviço</option>
              {servicos.map(servico => (
                <option key={servico.id} value={servico.id}>
                  {servico.nome} — R$ {servico.preco} ({servico.descricao})
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Escolha o profissional</span>
            <select
              name="profissional_id"
              value={dados.profissional_id}
              onChange={handleChange}
              required
            >
              <option value="">Selecione um profissional</option>
              {profissionais.map(prof => (
                <option key={prof.id} value={prof.id}>
                  {prof.nome} — {prof.especialidade}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Data</span>
            <input type="date" name="data" value={dados.data} onChange={handleChange} required />
          </label>

          <label className="field">
            <span>Horário</span>
            <select name="horario" value={dados.horario} onChange={handleChange} required>
              <option value="">Selecione um horário</option>
              {horariosDisponiveis.map(horario => (
                <option key={horario} value={horario} disabled={Boolean(agendamentosPorHorario[horario])}>
                  {horario} {agendamentosPorHorario[horario] ? '(ocupado)' : 'livre'}
                </option>
              ))}
            </select>
          </label>

          <label className="field field-full">
            <span>Observação (opcional)</span>
            <textarea name="observacao" value={dados.observacao} onChange={handleChange} rows="4" />
          </label>
        </div>

        <div className="form-actions">
          <button type="submit">Agendar</button>
          <p className="note">Se você se cadastrou com login e senha, use o cliente ID retornado após o cadastro ou verifique seu cadastro no banco.</p>
        </div>
      </form>
      <div className="schedule-info">
        <h3>Horários do profissional</h3>
        {loadingHorario ? (
          <p>Carregando horários ocupados...</p>
        ) : (
          <div className="booked-grid">
            {horariosDisponiveis.map(horario => (
              <div key={horario} className={`slot-pill ${agendamentosPorHorario[horario] ? 'slot-booked' : 'slot-free'}`}>
                <strong>{horario}</strong>
                <span>{agendamentosPorHorario[horario] ? `${agendamentosPorHorario[horario].length} agendado(s)` : 'Livre'}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
