import { useState, useEffect } from 'react';
import { transacaoService } from '../services/api';

function TransacaoForm({ editingTransacao, onSuccess, onCancel }) {
  const [formData, setFormData] = useState({
    descricao: '',
    valor: '',
    tipo: 'Receita',
    categoria: '',
    data: new Date().toISOString().split('T')[0],
    observacoes: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  const categoriasComuns = [
    'Venda de Produto',
    'Prestação de Serviço',
    'Investimento',
    'Matéria Prima',
    'Marketing',
    'Transporte',
    'Equipamentos',
    'Aluguel',
    'Internet/Telefone',
    'Doação',
    'Prêmio/Edital',
    'Outros'
  ];

  const categorias = {
    Receita: categoriasComuns,
    Despesa: categoriasComuns
  };

  useEffect(() => {
    if (editingTransacao) {
      setFormData({
        descricao: editingTransacao.descricao,
        valor: editingTransacao.valor,
        tipo: editingTransacao.tipo,
        categoria: editingTransacao.categoria,
        data: editingTransacao.data,
        observacoes: editingTransacao.observacoes || ''
      });
    } else {
      setFormData({
        descricao: '',
        valor: '',
        tipo: 'Receita',
        categoria: '',
        data: new Date().toISOString().split('T')[0],
        observacoes: ''
      });
    }
  }, [editingTransacao]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      ...(name === 'tipo' && { categoria: '' }) // Limpa categoria ao mudar tipo
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });

    try {
      if (editingTransacao) {
        await transacaoService.updateTransacao(editingTransacao.id, formData);
        setMessage({ text: 'Transação atualizada com sucesso!', type: 'success' });
      } else {
        await transacaoService.createTransacao(formData);
        setMessage({ text: 'Transação criada com sucesso!', type: 'success' });
      }
      
      setFormData({
        descricao: '',
        valor: '',
        tipo: 'Receita',
        categoria: '',
        data: new Date().toISOString().split('T')[0],
        observacoes: ''
      });
      
      setTimeout(() => {
        setMessage({ text: '', type: '' });
        onSuccess();
      }, 2000);
    } catch (error) {
      setMessage({ 
        text: error.response?.data?.message || 'Erro ao salvar transação', 
        type: 'error' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setFormData({
      descricao: '',
      valor: '',
      tipo: 'Receita',
      categoria: '',
      data: new Date().toISOString().split('T')[0],
      observacoes: ''
    });
    setMessage({ text: '', type: '' });
    onCancel();
  };

  return (
    <div className="form-section">
      <h2>{editingTransacao ? '✏️ Editar Transação' : '➕ Nova Transação Financeira'}</h2>
      
      {message.text && (
        <div className={`alert alert-${message.type}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="descricao">Descrição *</label>
          <input
            type="text"
            id="descricao"
            name="descricao"
            value={formData.descricao}
            onChange={handleChange}
            required
            placeholder="Ex: Venda de artesanato, Compra de material..."
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="valor">Valor (R$) *</label>
            <input
              type="number"
              id="valor"
              name="valor"
              step="0.01"
              value={formData.valor}
              onChange={handleChange}
              required
              placeholder="0.00"
            />
          </div>

          <div className="form-group">
            <label htmlFor="tipo">Tipo *</label>
            <select
              id="tipo"
              name="tipo"
              value={formData.tipo}
              onChange={handleChange}
              required
            >
              <option value="Receita">💰 Receita (Entrada)</option>
              <option value="Despesa">💸 Despesa (Saída)</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="categoria">Categoria *</label>
            <select
              id="categoria"
              name="categoria"
              value={formData.categoria}
              onChange={handleChange}
              required
            >
              <option value="">Selecione uma categoria</option>
              {categorias[formData.tipo].map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="data">Data *</label>
            <input
              type="date"
              id="data"
              name="data"
              value={formData.data}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="observacoes">Observações</label>
          <textarea
            id="observacoes"
            name="observacoes"
            value={formData.observacoes}
            onChange={handleChange}
            placeholder="Informações adicionais (opcional)"
            rows="3"
          />
        </div>

        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Salvando...' : (editingTransacao ? '💾 Atualizar' : '➕ Adicionar Transação')}
          </button>
          
          {editingTransacao && (
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={handleCancelEdit}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default TransacaoForm;
