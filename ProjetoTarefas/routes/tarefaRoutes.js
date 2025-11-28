const express = require('express');
const TarefaController = require('../controllers/tarefaController.js');

const router = express.Router();

router.get('/' , TarefaController.listar);
router.post('/adicionar' , TarefaController.adicionar);
router.post('/atualizar' , TarefaController.atualizar);
router.get('/excluir/:id' , TarefaController.excluir);


module.exports = router;