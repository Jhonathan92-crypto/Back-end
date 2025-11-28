const express = require('express');
const router = express.Router();
const conteudosController = require('../controller/produtoController.js');

router.get("/listatodos", conteudosController.getProdutos);
router.get("/buscarproduto/:id", conteudosController.getProduto);
router.post("/criarproduto", conteudosController.postProduto);
router.put("/atualizarproduto/:id", conteudosController.putProduto);
router.delete("/deletaproduto/:id", conteudosController.deleteProduto);

module.exports = router;
