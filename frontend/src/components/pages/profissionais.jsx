import { useState, useEffect } from 'react';
import { listarProfissionais } from '../services/api';

export default function Profissionais() {
  const [profissionais, setProfissionais] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listarProfissionais().then(dados => {
      setProfissionais(dados || []);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Carregando profissionais...</p>;

  return (
    <div>
      <h2>Profissionais</h2>
      {profissionais.length === 0 ? (
        <p>Nenhum profissional cadastrado.</p>
      ) : (
        profissionais.map(prof => (
          <div key={prof.id} className="card-profissional">
            <div style={{display: 'flex', gap: '12px', alignItems: 'center'}}>
              <div className="avatar-placeholder" title={prof.nome}>
                {prof.nome ? prof.nome.split(' ').map(n=>n[0]).slice(0,2).join('') : 'P'}
              </div>
              <h3 style={{margin:0}}>{prof.nome}</h3>
            </div>
            <p><strong>Especialidade:</strong> {prof.especialidade}</p>
            <p><strong>Telefone:</strong> {prof.telefone || 'Não informado'}</p>
            <p><strong>Status:</strong> {prof.ativo ? 'Ativo' : 'Inativo'}</p>
            {prof.servicos && prof.servicos.length > 0 && (
              <div>
                <strong>Serviços:</strong>
                <ul>
                  {prof.servicos.map(servico => (
                    <li key={servico.id}>{servico.nome} — R$ {servico.preco}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}
