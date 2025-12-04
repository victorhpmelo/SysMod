import { useState, useEffect } from 'react';
import { transacaoService } from '../services/api';

function HistoricoTransacoes({ refresh, onEdit }) {
  const [transacoes, setTransacoes] = useState([]);
  const [transacoesFiltradas, setTransacoesFiltradas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [filtros, setFiltros] = useState({
    tipo: 'Todos',
    categoria: 'Todas',
    busca: ''
  });

  useEffect(() => {
    fetchTransacoes();
  }, [refresh]);

  useEffect(() => {
    aplicarFiltros();
  }, [filtros, transacoes]);

  const fetchTransacoes = async () => {
    try {
      setLoading(true);
      const response = await transacaoService.getAllTransacoes();
      setTransacoes(response.data);
      setTransacoesFiltradas(response.data);
    } catch (error) {
      setMessage({ 
        text: 'Erro ao carregar transações', 
        type: 'error' 
      });
    } finally {
      setLoading(false);
    }
  };

  const aplicarFiltros = () => {
    let resultado = [...transacoes];

    // Filtro por tipo
    if (filtros.tipo !== 'Todos') {
      resultado = resultado.filter(t => t.tipo === filtros.tipo);
    }

    // Filtro por categoria
    if (filtros.categoria !== 'Todas') {
      resultado = resultado.filter(t => t.categoria === filtros.categoria);
    }

    // Filtro por busca
    if (filtros.busca) {
      const busca = filtros.busca.toLowerCase();
      resultado = resultado.filter(t => 
        t.descricao.toLowerCase().includes(busca) ||
        t.categoria.toLowerCase().includes(busca) ||
        (t.observacoes && t.observacoes.toLowerCase().includes(busca))
      );
    }

    setTransacoesFiltradas(resultado);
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
    return new Date(dateString + 'T00:00:00').toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getCategorias = () => {
    const cats = new Set(transacoes.map(t => t.categoria));
    return ['Todas', ...Array.from(cats)];
  };

  if (loading) {
    return (
      <div className="page-content">
        <div className="loading">Carregando histórico...</div>
      </div>
    );
  }

  return (
    <div className="page-content historico-page">
      <h2 className="page-title">📋 Histórico</h2>

      {message.text && (
        <div className={`alert alert-${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Filtros */}
      <div className="filtros-section">
        <div className="filtros-grid">
          <div className="filtro-group">
            <label>🔍 Buscar:</label>
            <input
              type="text"
              placeholder="Buscar por descrição..."
              value={filtros.busca}
              onChange={(e) => setFiltros({ ...filtros, busca: e.target.value })}
              className="filtro-input"
            />
          </div>

          <div className="filtro-group">
            <label>📊 Tipo:</label>
            <select
              value={filtros.tipo}
              onChange={(e) => setFiltros({ ...filtros, tipo: e.target.value })}
              className="filtro-select"
            >
              <option value="Todos">Todos</option>
              <option value="Receita">Receitas</option>
              <option value="Despesa">Despesas</option>
            </select>
          </div>

          <div className="filtro-group">
            <label>🏷️ Categoria:</label>
            <select
              value={filtros.categoria}
              onChange={(e) => setFiltros({ ...filtros, categoria: e.target.value })}
              className="filtro-select"
            >
              {getCategorias().map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="filtros-info">
          <span className="badge-info">
            {transacoesFiltradas.length} de {transacoes.length} transações
          </span>
        </div>
      </div>

      {/* Lista de transações */}
      {transacoesFiltradas.length === 0 ? (
        <div className="empty-state">
          <p>📝 Nenhuma transação encontrada com os filtros aplicados.</p>
          <p>Tente ajustar os filtros ou adicione uma nova transação!</p>
        </div>
      ) : (
        <div className="transacoes-list">
          {transacoesFiltradas.map((transacao) => (
            <div key={transacao.id} className="transacao-card-full">
              <div className="transacao-header">
                <div className="transacao-tipo-icon">
                  {transacao.tipo === 'Receita' ? '💰' : '💸'}
                </div>
                <div className="transacao-title">
                  <h3>{transacao.descricao}</h3>
                  <span className={`tipo-badge ${transacao.tipo.toLowerCase()}`}>
                    {transacao.tipo}
                  </span>
                </div>
                <div className="transacao-valor-destaque">
                  <p className={`valor-grande ${transacao.tipo.toLowerCase()}`}>
                    {transacao.tipo === 'Receita' ? '+' : '-'} {formatCurrency(Math.abs(transacao.valor))}
                  </p>
                </div>
              </div>

              <div className="transacao-detalhes">
                <div className="detalhe-item">
                  <span className="detalhe-label">📁 Categoria:</span>
                  <span className="detalhe-valor">{transacao.categoria}</span>
                </div>
                <div className="detalhe-item">
                  <span className="detalhe-label">📅 Data:</span>
                  <span className="detalhe-valor">{formatDate(transacao.data)}</span>
                </div>
                {transacao.observacoes && (
                  <div className="detalhe-item full-width">
                    <span className="detalhe-label">💬 Observações:</span>
                    <span className="detalhe-valor observacao">{transacao.observacoes}</span>
                  </div>
                )}
              </div>

              <div className="transacao-actions">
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

export default HistoricoTransacoes;
