const express = require('express');
const router = express.Router();
const TipoPagamentosController = require('../controllers/TipoPagamentosController');

//1 - Seleção de todos os tipos de pagamentos
router.get('/selecionarTodosPagamentos', TipoPagamentosController.selecionarTodosPagamentos);

//2 - Inclusão de tipo de pagamentos
router.post('/incluirPagamento' , TipoPagamentosController.incluirPagamento);

//3 - Atualizar tipo de pagamentos
router.put('/updatePagamento/:id' , TipoPagamentosController.updatePagamento);

// //4- Deleção de tipo de pagamentos
router.delete('/deletarPagamento/:id' , TipoPagamentosController.deletarPagamento);


module.exports = router;