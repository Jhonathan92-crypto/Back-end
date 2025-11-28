const usuarioModel = require('../models/usuariosModel');

const registarUsuario = async (req , res) => {
    const {nome, email, senha } = req.body;

    try{
        const senhaHash = await usuarioModel.gerarSenhaHash(senha);
        const usuario = await usuarioModel.criarUsuario(nome, email, senhaHash);
        res.status(201).json(usuario);
    }catch(erro){
        res.status(500).json({erro: 'Erro ao registrar usuário' ,detalhe: erro.message})
    }
};


const loginUsuario = async (req, res) =>{
    const { email, senha } = req.body;
    try{
        const usuario = await usuarioModel.buscarUsuarioPorEmail(email);
        if(!usuario){
            return res.status(401).json({erro: 'Usuario não encontrado'});
        }

        const senhaValida = await usuarioModel.compararSenhas(senha, usuario.senha);
        if(!senhaValida){
            return res.status(401).json({ erro: 'Senha inválida'});
        }

        res.json({mensagem: 'Login realizado com sucesso' , usuario:{
            id:usuario.id, nome:usuario.nome, email:usuario.email
        }})

        // const token = usuarioModel.gerarTokenJWT(usuario.id);
        // res.json({ token, usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email}});
    }catch (erro){
        res.status(500).json({erro: 'Erro ao buscar usuario', detalhe: erro.message})
    }
};

const selecionarTodosUsuarios = async (req , res) => {

    try {
       const usuario = await usuarioModel.selecionarTodosUsuarios();
       res.json(usuario);
    }catch (erro) {
        res.status(500).json({
            erro:'Erro ao buscar usuarios',
            detalhe: error.menssage
        })
    }
}

const getUsuarioPorId = async (req, res) => {
    const {id} = req.params;
    try{
        const usuario = await usuarioModel.buscarUsuarioPorId(id);
        if(!usuario){
            return res.status(404).json({erro:'erro: ao buscar usuario' , detalhe:error.message});
             };
             res.json(usuario)
        }catch (error) {
            res.status(500).json({ erro: 'Erro ao buscar usuário', detalhe: error.message})
        };
}



module.exports = {
    registarUsuario,
    loginUsuario,
    getUsuarioPorId,
    selecionarTodosUsuarios
}