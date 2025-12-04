import { useState, useEffect } from 'react';
import { itemService } from '../services/api';

function ItemList({ refresh, onEdit }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    fetchItems();
  }, [refresh]);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await itemService.getAllItems();
      setItems(response.data);
    } catch (error) {
      setMessage({ 
        text: 'Erro ao carregar itens', 
        type: 'error' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este item?')) {
      try {
        await itemService.deleteItem(id);
        setMessage({ text: 'Item excluído com sucesso!', type: 'success' });
        fetchItems();
        
        setTimeout(() => {
          setMessage({ text: '', type: '' });
        }, 3000);
      } catch (error) {
        setMessage({ 
          text: error.response?.data?.message || 'Erro ao excluir item', 
          type: 'error' 
        });
      }
    }
  };

  if (loading) {
    return (
      <div className="list-section">
        <div className="loading">Carregando itens...</div>
      </div>
    );
  }

  return (
    <div className="list-section">
      <h2>📋 Lista de Itens ({items.length})</h2>
      
      {message.text && (
        <div className={`alert alert-${message.type}`}>
          {message.text}
        </div>
      )}

      {items.length === 0 ? (
        <div className="empty-state">
          <p>Nenhum item cadastrado ainda.</p>
          <p>Comece adicionando um novo item acima!</p>
        </div>
      ) : (
        <div className="items-grid">
          {items.map((item) => (
            <div key={item._id} className="item-card">
              <h3>{item.nome}</h3>
              <p>{item.descricao}</p>
              <div>
                <span className="category">{item.categoria}</span>
                <span className={`status ${item.status === 'Ativo' ? 'active' : 'inactive'}`}>
                  {item.status}
                </span>
              </div>
              <div className="item-actions">
                <button 
                  className="btn btn-edit"
                  onClick={() => onEdit(item)}
                >
                  ✏️ Editar
                </button>
                <button 
                  className="btn btn-delete"
                  onClick={() => handleDelete(item._id)}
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

export default ItemList;
