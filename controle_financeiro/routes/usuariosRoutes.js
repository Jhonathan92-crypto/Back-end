const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuariosController');

//rotas de usuários
router.post('/registrar' , usuariosController.registarUsuario);
router.post('/login' , usuariosController.loginUsuario);
router.get('/selecionarTodosUsuarios' , usuariosController.selecionarTodosUsuarios);
router.get('/getUsuarioPorId/:id' , usuariosController.getUsuarioPorId);

module.exports = router;