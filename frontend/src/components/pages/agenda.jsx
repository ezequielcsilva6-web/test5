import { useState, useEffect, useMemo } from 'react';
import { listarAgendamentos, listarProfissionais, cancelarAgendamento } from '../services/api';

export default function Agenda() {
  const [agendamentos, setAgendamentos] = useState([]);
  const [profissionais, setProfissionais] = useState([]);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    setLoading(true);
    Promise.all([listarAgendamentos(date), listarProfissionais()])
      .then(([ags, profs]) => {
        setAgendamentos(ags || []);
        setProfissionais(profs || []);
      })
      .finally(() => setLoading(false));
  }, [date]);

  const horarios = useMemo(() => {
    const list = [];
    for (let h = 9; h <= 18; h += 0.5) {
      const hour = Math.floor(h);
      const min = h % 1 === 0 ? 0 : 30;
      list.push(`${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`);
    }
    return list;
  }, []);

  const grid = useMemo(() => {
    const map = {};
    horarios.forEach(t => { map[t] = {}; });
    (agendamentos || []).forEach(ag => {
      const d = new Date(ag.data);
      const t = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      if (!map[t]) map[t] = {};
      const pid = ag.profissional?.id || ag.profissional_id;
      map[t][pid] = map[t][pid] || [];
      map[t][pid].push(ag);
    });
    return map;
  }, [agendamentos, horarios]);

  const handleCancel = async id => {
    if (!window.confirm('Deseja cancelar este agendamento?')) return;
    setCancellingId(id);
    const res = await cancelarAgendamento(id);
    setCancellingId(null);
    if (!res.error) {
      setAgendamentos(prev => prev.filter(a => a.id !== id && a.id !== Number(id)));
      alert(res.message || 'Agendamento cancelado');
    } else {
      alert(res.error);
    }
  };

  if (loading) return <p>Carregando a agenda...</p>;

  const rowColumns = {
    gridTemplateColumns: `160px repeat(${Math.max(profissionais.length, 1)}, minmax(180px, 1fr))`
  };

  return (
    <main className="page">
      <div className="agenda-controls">
        <h2>Agenda do dia</h2>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      </div>

      <div className="agenda-grid">
        <div className="agenda-row header-row" style={rowColumns}>
          <div className="agenda-header time-column">Horário</div>
          {profissionais.map(p => (
            <div key={p.id} className="agenda-header prof-column">{p.nome}</div>
          ))}
        </div>

        {horarios.map(h => (
          <div key={h} className="agenda-row" style={rowColumns}>
            <div className="time-cell">{h}</div>
            {profissionais.map(p => (
              <div key={`${p.id}-${h}`} className="agenda-cell">
                {grid[h] && grid[h][p.id] && grid[h][p.id].length > 0 ? (
                  grid[h][p.id].map(ag => (
                    <div key={ag.id} className="card-agendamento small">
                      <div className="card-head">{ag.cliente?.nome || 'Cliente'}</div>
                      <div className="card-sub">{ag.servico?.nome || ''}</div>
                      <div className="card-actions">
                        <button className="cancel-button" onClick={() => handleCancel(ag.id)} disabled={cancellingId === ag.id}>
                          {cancellingId === ag.id ? 'Cancelando...' : 'Cancelar'}
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="slot-free small">Livre</div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </main>
  );
}
