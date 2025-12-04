import { useState, useEffect } from 'react';
import { transacaoService } from '../services/api';

function ResumoFinanceiro({ refresh, onNewTransaction }) {
  const [resumo, setResumo] = useState({ totalReceitas: 0, totalDespesas: 0, saldo: 0 });
  const [transacoes, setTransacoes] = useState([]);
  const [categorias, setCategorias] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDados();
  }, [refresh]);

  const fetchDados = async () => {
    try {
      setLoading(true);
      const response = await transacaoService.getAllTransacoes();
      setTransacoes(response.data);
      setResumo(response.resumo);
      
      // Calcular resumo por categoria
      const resumoCat = response.data.reduce((acc, t) => {
        const cat = t.categoria;
        if (!acc[cat]) {
          acc[cat] = { receitas: 0, despesas: 0, total: 0, count: 0 };
        }
        const valor = parseFloat(t.valor);
        acc[cat].count++;
        if (t.tipo === 'Receita') {
          acc[cat].receitas += valor;
          acc[cat].total += valor;
        } else {
          acc[cat].despesas += Math.abs(valor);
          acc[cat].total -= Math.abs(valor);
        }
        return acc;
      }, {});
      
      setCategorias(resumoCat);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const getUltimasTransacoes = () => {
    return transacoes.slice(0, 5);
  };

  if (loading) {
    return (
      <div className="page-content">
        <div className="loading">Carregando dados financeiros...</div>
      </div>
    );
  }

  return (
    <div className="page-content resumo-page">
      <h2 className="page-title">📊 Visão Geral</h2>

      {/* Cards principais */}
      <div className="resumo-cards-grid">
        <div className="big-card receita-card">
          <div className="card-icon">💰</div>
          <div className="card-content">
            <h3>Total de Receitas</h3>
            <p className="card-value receita">{formatCurrency(resumo.totalReceitas)}</p>
            <span className="card-label">Entradas</span>
          </div>
        </div>

        <div className="big-card despesa-card">
          <div className="card-icon">💸</div>
          <div className="card-content">
            <h3>Total de Despesas</h3>
            <p className="card-value despesa">{formatCurrency(resumo.totalDespesas)}</p>
            <span className="card-label">Saídas</span>
          </div>
        </div>

        <div className="big-card saldo-card">
          <div className="card-icon">💵</div>
          <div className="card-content">
            <h3>Saldo Atual</h3>
            <p className={`card-value ${parseFloat(resumo.saldo) >= 0 ? 'saldo-positivo' : 'saldo-negativo'}`}>
              {formatCurrency(resumo.saldo)}
            </p>
            <span className="card-label">Resultado</span>
          </div>
        </div>

        <div className="big-card info-card">
          <div className="card-icon">📈</div>
          <div className="card-content">
            <h3>Total de Transações</h3>
            <p className="card-value info">{transacoes.length}</p>
            <span className="card-label">Registradas</span>
          </div>
        </div>
      </div>

      {/* Resumo por categorias */}
      <div className="section">
        <h3 className="section-title">💼 Resumo por Categoria</h3>
        <div className="categorias-grid">
          {Object.entries(categorias).length > 0 ? (
            Object.entries(categorias).map(([categoria, dados]) => (
              <div key={categoria} className="categoria-card">
                <h4>{categoria}</h4>
                <div className="categoria-dados">
                  <div className="dado">
                    <span className="label">Receitas:</span>
                    <span className="valor receita">{formatCurrency(dados.receitas)}</span>
                  </div>
                  <div className="dado">
                    <span className="label">Despesas:</span>
                    <span className="valor despesa">{formatCurrency(dados.despesas)}</span>
                  </div>
                  <div className="dado total">
                    <span className="label">Saldo:</span>
                    <span className={`valor ${dados.total >= 0 ? 'positivo' : 'negativo'}`}>
                      {formatCurrency(dados.total)}
                    </span>
                  </div>
                  <div className="categoria-footer">
                    <span className="badge">{dados.count} transações</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="empty-message">Nenhuma categoria registrada ainda.</p>
          )}
        </div>
      </div>

      {/* Últimas transações */}
      <div className="section">
        <h3 className="section-title">🕐 Últimas Transações</h3>
        {getUltimasTransacoes().length > 0 ? (
          <div className="ultimas-transacoes">
            {getUltimasTransacoes().map((transacao) => (
              <div key={transacao.id} className="transacao-mini">
                <div className="transacao-icon">
                  {transacao.tipo === 'Receita' ? '💰' : '💸'}
                </div>
                <div className="transacao-info">
                  <h4>{transacao.descricao}</h4>
                  <span className="categoria-badge">{transacao.categoria}</span>
                </div>
                <div className="transacao-valor">
                  <p className={`valor ${transacao.tipo.toLowerCase()}`}>
                    {transacao.tipo === 'Receita' ? '+' : '-'} {formatCurrency(Math.abs(transacao.valor))}
                  </p>
                  <span className="data">{new Date(transacao.data + 'T00:00:00').toLocaleDateString('pt-BR')}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-message">Nenhuma transação registrada ainda.</p>
        )}
      </div>

      {/* Botão de ação */}
      <div className="action-section">
        <button className="btn btn-primary btn-large" onClick={onNewTransaction}>
          ➕ Adicionar Nova Transação
        </button>
      </div>
    </div>
  );
}

export default ResumoFinanceiro;
