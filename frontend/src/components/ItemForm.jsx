import { useState, useEffect } from 'react';
import { itemService } from '../services/api';

function ItemForm({ editingItem, onSuccess, onCancel }) {
  const [formData, setFormData] = useState({
    nome: '',
    descricao: '',
    categoria: '',
    status: 'Ativo'
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    if (editingItem) {
      setFormData({
        nome: editingItem.nome,
        descricao: editingItem.descricao,
        categoria: editingItem.categoria,
        status: editingItem.status
      });
    } else {
      setFormData({
        nome: '',
        descricao: '',
        categoria: '',
        status: 'Ativo'
      });
    }
  }, [editingItem]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });

    try {
      if (editingItem) {
        await itemService.updateItem(editingItem._id, formData);
        setMessage({ text: 'Item atualizado com sucesso!', type: 'success' });
      } else {
        await itemService.createItem(formData);
        setMessage({ text: 'Item criado com sucesso!', type: 'success' });
      }
      
      setFormData({
        nome: '',
        descricao: '',
        categoria: '',
        status: 'Ativo'
      });
      
      setTimeout(() => {
        setMessage({ text: '', type: '' });
        onSuccess();
      }, 2000);
    } catch (error) {
      setMessage({ 
        text: error.response?.data?.message || 'Erro ao salvar item', 
        type: 'error' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setFormData({
      nome: '',
      descricao: '',
      categoria: '',
      status: 'Ativo'
    });
    setMessage({ text: '', type: '' });
    onCancel();
  };

  return (
    <div className="form-section">
      <h2>{editingItem ? '✏️ Editar Item' : '➕ Adicionar Novo Item'}</h2>
      
      {message.text && (
        <div className={`alert alert-${message.type}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nome">Nome *</label>
          <input
            type="text"
            id="nome"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            required
            placeholder="Digite o nome do item"
          />
        </div>

        <div className="form-group">
          <label htmlFor="descricao">Descrição *</label>
          <textarea
            id="descricao"
            name="descricao"
            value={formData.descricao}
            onChange={handleChange}
            required
            placeholder="Digite a descrição do item"
          />
        </div>

        <div className="form-group">
          <label htmlFor="categoria">Categoria *</label>
          <input
            type="text"
            id="categoria"
            name="categoria"
            value={formData.categoria}
            onChange={handleChange}
            required
            placeholder="Digite a categoria"
          />
        </div>

        <div className="form-group">
          <label htmlFor="status">Status *</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
          >
            <option value="Ativo">Ativo</option>
            <option value="Inativo">Inativo</option>
          </select>
        </div>

        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Salvando...' : (editingItem ? 'Atualizar' : 'Criar Item')}
          </button>
          
          {editingItem && (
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

export default ItemForm;
