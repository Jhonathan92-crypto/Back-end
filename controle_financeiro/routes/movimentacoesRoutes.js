const express = require('express');
const router = express.Router();
const movimentacoesController = require('../controllers/movimentacoesController');

router.post('/adicionar' , movimentacoesController.adicionarMovimentacao);

//selecionar todas as movimentações
router.get('/selecionarTodos' , movimentacoesController.selecionarTodos);


//d-alterar movimentação
router.put('/alterarMovimentacao/:id' , movimentacoesController.alterarMovimentacao);

//b-selecionar todos por id 
router.get('/selecionarTodosPorId/:id' , movimentacoesController.selecionarTodosPorId);



// e - deletar movimentacao
router.delete('/excluirMovimentacao/:id' , movimentacoesController.excluirMovimentacao)

module.exports = router;

