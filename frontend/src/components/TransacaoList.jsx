import { useState, useEffect } from 'react';
import { transacaoService } from '../services/api';

function TransacaoList({ refresh, onEdit }) {
  const [transacoes, setTransacoes] = useState([]);
  const [resumo, setResumo] = useState({ totalReceitas: 0, totalDespesas: 0, saldo: 0 });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    fetchTransacoes();
  }, [refresh]);

  const fetchTransacoes = async () => {
    try {
      setLoading(true);
      const response = await transacaoService.getAllTransacoes();
      setTransacoes(response.data);
      setResumo(response.resumo);
    } catch (error) {
      setMessage({ 
        text: 'Erro ao carregar transações', 
        type: 'error' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir esta transação?')) {
      try {
        await transacaoService.deleteTransacao(id);
        setMessage({ text: 'Transação excluída com sucesso!', type: 'success' });
        fetchTransacoes();
        
        setTimeout(() => {
          setMessage({ text: '', type: '' });
        }, 3000);
      } catch (error) {
        setMessage({ 
          text: error.response?.data?.message || 'Erro ao excluir transação', 
          type: 'error' 
        });
      }
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDate = (dateString) => {
    return new Date(dateString + 'T00:00:00').toLocaleDateString('pt-BR');
  };

  if (loading) {
    return (
      <div className="list-section">
        <div className="loading">Carregando transações...</div>
      </div>
    );
  }

  return (
    <div className="list-section">
      <h2>💼 Resumo Financeiro</h2>
      
      <div className="resumo-financeiro">
        <div className="resumo-card">
          <h3>Receitas</h3>
          <p className="valor receita">{formatCurrency(resumo.totalReceitas)}</p>
        </div>
        <div className="resumo-card">
          <h3>Despesas</h3>
          <p className="valor despesa">{formatCurrency(resumo.totalDespesas)}</p>
        </div>
        <div className="resumo-card">
          <h3>Saldo</h3>
          <p className="valor saldo">{formatCurrency(resumo.saldo)}</p>
        </div>
      </div>

      <h2>📊 Histórico de Transações ({transacoes.length})</h2>
      
      {message.text && (
        <div className={`alert alert-${message.type}`}>
          {message.text}
        </div>
      )}

      {transacoes.length === 0 ? (
        <div className="empty-state">
          <p>📝 Nenhuma transação registrada ainda.</p>
          <p>Comece registrando suas receitas e despesas acima!</p>
          <p className="info-text">💡 Dica: Mantenha suas finanças organizadas para fazer seu negócio crescer!</p>
        </div>
      ) : (
        <div className="items-grid">
          {transacoes.map((transacao) => (
            <div key={transacao.id} className="item-card">
              <h3>
                {transacao.descricao}
                <span className={`tipo-badge ${transacao.tipo.toLowerCase()}`}>
                  {transacao.tipo === 'Receita' ? '💰' : '💸'} {transacao.tipo}
                </span>
              </h3>
              
              <p className={`valor ${transacao.tipo.toLowerCase()}`}>
                {transacao.tipo === 'Receita' ? '+' : '-'} {formatCurrency(transacao.valor)}
              </p>
              
              <div>
                <span className="category">{transacao.categoria}</span>
                <span className="data">📅 {formatDate(transacao.data)}</span>
              </div>
              
              {transacao.observacoes && (
                <p style={{ fontSize: '0.9rem', marginTop: '10px', fontStyle: 'italic' }}>
                  💬 {transacao.observacoes}
                </p>
              )}
              
              <div className="item-actions">
                <button 
                  className="btn btn-edit"
                  onClick={() => onEdit(transacao)}
                >
                  ✏️ Editar
                </button>
                <button 
                  className="btn btn-delete"
                  onClick={() => handleDelete(transacao.id)}
                >
                  🗑️ Excluir
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TransacaoList;
