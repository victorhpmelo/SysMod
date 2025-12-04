const Item = require('../models/Item');

// CREATE - Criar novo item
exports.createItem = async (req, res) => {
  try {
    const item = await Item.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Item criado com sucesso',
      data: item
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Erro ao criar item',
      error: error.message
    });
  }
};

// READ - Listar todos os itens
exports.getAllItems = async (req, res) => {
  try {
    const items = await Item.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao buscar itens',
      error: error.message
    });
  }
};

// READ - Buscar item por ID
exports.getItemById = async (req, res) => {
  try {
    const item = await Item.findByPk(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item não encontrado'
      });
    }
    res.status(200).json({
      success: true,
      data: item
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao buscar item',
      error: error.message
    });
  }
};

// UPDATE - Atualizar item
exports.updateItem = async (req, res) => {
  try {
    const item = await Item.findByPk(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item não encontrado'
      });
    }
    
    await item.update(req.body);
    res.status(200).json({
      success: true,
      message: 'Item atualizado com sucesso',
      data: item
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Erro ao atualizar item',
      error: error.message
    });
  }
};

// DELETE - Deletar item
exports.deleteItem = async (req, res) => {
// DELETE - Deletar item
exports.deleteItem = async (req, res) => {
  try {
    const item = await Item.findByPk(req.params.id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item não encontrado'
      });
    }
    
    await item.destroy();
    res.status(200).json({
      success: true,
      message: 'Item deletado com sucesso'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao deletar item',
      error: error.message
    });
  }
};