const express = require('express');
const router = express.Router();
const movimentacoesController = require('../controllers/movimentacoesController');

router.post('/adicionar', movimentacoesController.adicionarMovimentacao);
router.get('/selecionarTodasMovimentacoes', movimentacoesController.selecionarTodasMovimentacoes);
router.put('/alterarMovimentacao/:id',movimentacoesController.alterarMovimentacao) //esse para métodos de update
router.delete('/deletarMovimentacao/:id', movimentacoesController.deletarMovimentacao) //esse para métodos de exclusão
router.get('/selecionarPorId/:id', movimentacoesController.selecionarPorId)

// f) select para geração do relatorio 
router.get('/getMovimentacaoUsuarioTipo',movimentacoesController.getMovimentacaoUsuarioTipo);



router.get('/getDadosGraficoTipoPagamento/:id', movimentacoesController.getDadosGraficoTipoPagamento);


router.get('/getDadosGraficoTipoMovimentacao/:id' , movimentacoesController.getDadosGraficoTipoMovimentacao)


module.exports = router;