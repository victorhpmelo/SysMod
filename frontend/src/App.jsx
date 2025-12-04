import { useState } from 'react';
import './App.css';
import TransacaoForm from './components/TransacaoForm';
import ResumoFinanceiro from './components/ResumoFinanceiro';
import HistoricoTransacoes from './components/HistoricoTransacoes';

function App() {
  const [editingTransacao, setEditingTransacao] = useState(null);
  const [refreshList, setRefreshList] = useState(false);
  const [currentPage, setCurrentPage] = useState('resumo'); // 'resumo', 'novo', 'historico'

  const handleEdit = (transacao) => {
    setEditingTransacao(transacao);
    setCurrentPage('novo');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSuccess = () => {
    setEditingTransacao(null);
    setRefreshList(!refreshList);
    setCurrentPage('resumo');
  };

  const handleCancel = () => {
    setEditingTransacao(null);
    setCurrentPage('resumo');
  };

  const handleNewTransaction = () => {
    setEditingTransacao(null);
    setCurrentPage('novo');
  };

  return (
    <div className="app">
      <header className="header">
        <h1>💰 FinanJovem</h1>
        <p>Controle Financeiro para Jovens Empreendedores</p>
        <p className="subtitle">
          🚀 Transforme desafios em oportunidades através do controle financeiro!
        </p>
      </header>

      {/* Navegação */}
      <nav className="navigation">
        <button 
          className={`nav-btn ${currentPage === 'resumo' ? 'active' : ''}`}
          onClick={() => setCurrentPage('resumo')}
        >
          📊 Resumo Financeiro
        </button>
        <button 
          className={`nav-btn ${currentPage === 'novo' ? 'active' : ''}`}
          onClick={handleNewTransaction}
        >
          ➕ Nova Transação
        </button>
        <button 
          className={`nav-btn ${currentPage === 'historico' ? 'active' : ''}`}
          onClick={() => setCurrentPage('historico')}
        >
          📋 Histórico
        </button>
      </nav>

      <div className="container">
        {/* Página de Resumo Financeiro */}
        {currentPage === 'resumo' && (
          <ResumoFinanceiro 
            refresh={refreshList}
            onNewTransaction={handleNewTransaction}
          />
        )}

        {/* Página de Nova Transação / Edição */}
        {currentPage === 'novo' && (
          <TransacaoForm
            editingTransacao={editingTransacao}
            onSuccess={handleFormSuccess}
            onCancel={handleCancel}
          />
        )}

        {/* Página de Histórico */}
        {currentPage === 'historico' && (
          <HistoricoTransacoes
            refresh={refreshList}
            onEdit={handleEdit}
          />
        )}
      </div>
    </div>
  );
}

export default App;
