const express = require('express');
const router = express.Router();
const transacaoController = require('../controllers/transacaoController');

// Rotas CRUD
router.post('/transacoes', transacaoController.createTransacao);           // CREATE
router.get('/transacoes', transacaoController.getAllTransacoes);           // READ (all)
router.get('/transacoes/:id', transacaoController.getTransacaoById);       // READ (one)
router.get('/resumo/categorias', transacaoController.getResumoCategoria);  // READ (resumo)
router.put('/transacoes/:id', transacaoController.updateTransacao);        // UPDATE
router.delete('/transacoes/:id', transacaoController.deleteTransacao);     // DELETE

module.exports = router;
