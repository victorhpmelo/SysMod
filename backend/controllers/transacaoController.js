const Transacao = require('../models/Item');
const { Op } = require('sequelize');
const { isConnected } = require('../config/database');
const localStorageService = require('../services/localStorageService');

// CREATE - Criar nova transação
exports.createTransacao = async (req, res) => {
  try {
    let transacao;
    
    if (isConnected()) {
      transacao = await Transacao.create(req.body);
    } else {
      transacao = await localStorageService.create(req.body);
    }
    
    res.status(201).json({
      success: true,
      message: 'Transação criada com sucesso',
      data: transacao
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Erro ao criar transação',
      error: error.message
    });
  }
};

// READ - Listar todas as transações
exports.getAllTransacoes = async (req, res) => {
  try {
    let transacoes;
    
    if (isConnected()) {
      transacoes = await Transacao.findAll({
        order: [['data', 'DESC'], ['createdAt', 'DESC']]
      });
    } else {
      transacoes = await localStorageService.findAll();
      // Ordenar manualmente para fallback
      transacoes.sort((a, b) => {
        const dateCompare = new Date(b.data) - new Date(a.data);
        if (dateCompare !== 0) return dateCompare;
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
    }
    
    // Calcular resumo financeiro
    const resumo = transacoes.reduce((acc, t) => {
      const valor = parseFloat(t.valor);
      if (t.tipo === 'Receita') {
        acc.totalReceitas += valor;
      } else {
        acc.totalDespesas += Math.abs(valor);
      }
      return acc;
    }, { totalReceitas: 0, totalDespesas: 0 });
    
    resumo.saldo = resumo.totalReceitas - resumo.totalDespesas;
    
    res.status(200).json({
      success: true,
      count: transacoes.length,
      resumo: {
        totalReceitas: resumo.totalReceitas.toFixed(2),
        totalDespesas: resumo.totalDespesas.toFixed(2),
        saldo: resumo.saldo.toFixed(2)
      },
      data: transacoes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao buscar transações',
      error: error.message
    });
  }
};

// READ - Buscar transação por ID
exports.getTransacaoById = async (req, res) => {
  try {
    let transacao;
    
    if (isConnected()) {
      transacao = await Transacao.findByPk(req.params.id);
    } else {
      transacao = await localStorageService.findById(req.params.id);
    }
    
    if (!transacao) {
      return res.status(404).json({
        success: false,
        message: 'Transação não encontrada'
      });
    }
    res.status(200).json({
      success: true,
      data: transacao
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao buscar transação',
      error: error.message
    });
  }
};

// READ - Obter resumo por categoria
exports.getResumoCategoria = async (req, res) => {
  try {
    let transacoes;
    
    if (isConnected()) {
      transacoes = await Transacao.findAll();
    } else {
      transacoes = await localStorageService.findAll();
    }
    
    const resumo = transacoes.reduce((acc, t) => {
      const categoria = t.categoria;
      const valor = parseFloat(t.valor);
      
      if (!acc[categoria]) {
        acc[categoria] = { receitas: 0, despesas: 0, total: 0 };
      }
      
      if (t.tipo === 'Receita') {
        acc[categoria].receitas += valor;
        acc[categoria].total += valor;
      } else {
        acc[categoria].despesas += valor;
        acc[categoria].total -= valor;
      }
      
      return acc;
    }, {});
    
    res.status(200).json({
      success: true,
      data: resumo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao gerar resumo',
      error: error.message
    });
  }
};

// UPDATE - Atualizar transação
exports.updateTransacao = async (req, res) => {
  try {
    let transacao;
    
    if (isConnected()) {
      transacao = await Transacao.findByPk(req.params.id);
      if (!transacao) {
        return res.status(404).json({
          success: false,
          message: 'Transação não encontrada'
        });
      }
      await transacao.update(req.body);
    } else {
      transacao = await localStorageService.update(req.params.id, req.body);
      if (!transacao) {
        return res.status(404).json({
          success: false,
          message: 'Transação não encontrada'
        });
      }
    }
    
    res.status(200).json({
      success: true,
      message: 'Transação atualizada com sucesso',
      data: transacao
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Erro ao atualizar transação',
      error: error.message
    });
  }
};

// DELETE - Deletar transação
exports.deleteTransacao = async (req, res) => {
  try {
    let deleted;
    
    if (isConnected()) {
      const transacao = await Transacao.findByPk(req.params.id);
      if (!transacao) {
        return res.status(404).json({
          success: false,
          message: 'Transação não encontrada'
        });
      }
      await transacao.destroy();
      deleted = true;
    } else {
      deleted = await localStorageService.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Transação não encontrada'
        });
      }
    }
    res.status(200).json({
      success: true,
      message: 'Transação deletada com sucesso'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao deletar transação',
      error: error.message
    });
  }
};
