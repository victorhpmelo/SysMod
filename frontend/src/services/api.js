import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const transacaoService = {
  // CREATE - Criar nova transação
  createTransacao: async (transacaoData) => {
    const response = await api.post('/transacoes', transacaoData);
    return response.data;
  },

  // READ - Buscar todas as transações
  getAllTransacoes: async () => {
    const response = await api.get('/transacoes');
    return response.data;
  },

  // READ - Buscar transação por ID
  getTransacaoById: async (id) => {
    const response = await api.get(`/transacoes/${id}`);
    return response.data;
  },

  // READ - Buscar resumo por categoria
  getResumoCategoria: async () => {
    const response = await api.get('/resumo/categorias');
    return response.data;
  },

  // UPDATE - Atualizar transação
  updateTransacao: async (id, transacaoData) => {
    const response = await api.put(`/transacoes/${id}`, transacaoData);
    return response.data;
  },

  // DELETE - Deletar transação
  deleteTransacao: async (id) => {
    const response = await api.delete(`/transacoes/${id}`);
    return response.data;
  },
};

export default api;
