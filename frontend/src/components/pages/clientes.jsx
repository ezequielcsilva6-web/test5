import { useState, useEffect } from 'react';
import { listarClientes } from '../services/api';

export default function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listarClientes().then(dados => {
      setClientes(dados || []);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Carregando clientes...</p>;

  return (
    <div>
      <h2>Clientes</h2>
      {clientes.length === 0 ? (
        <p>Nenhum cliente cadastrado.</p>
      ) : (
        clientes.map(cliente => (
          <div key={cliente.id} className="card-cliente">
            <h3>{cliente.nome}</h3>
            <p><strong>Email:</strong> {cliente.email}</p>
            <p><strong>Telefone:</strong> {cliente.telefone || 'Não informado'}</p>
            <p><strong>Cadastrado em:</strong> {new Date(cliente.data_cadastro).toLocaleDateString()}</p>
          </div>
        ))
      )}
    </div>
  );
}
