const usuarioModel = require('../models/usuariosModel');

const registrarUsuario = async (req, res) => {
    const { nome, email, senha } = req.body;

    try{
        console.log("1");
        const senhaHash = await usuarioModel.gerarSenhaHash(senha);
        const usuario = await usuarioModel.criarUsuario(nome, email, senhaHash);
        res.status(201).json(usuario)
    }catch(error){
        res.status(500).json({ error: 'Erro ao registrar usuário', detalhe: error.message});
    }
}

const loginUsuario = async (req, res) => {
    const { email, senha } = req.body;
    try{
        const usuario = await usuarioModel.buscarUsuarioPorEmail(email);
        if(!usuario){
            return res.status(401).json({ erro: 'Usuário não encontrado' });
        }

        const senhaValida = await usuarioModel.compararSenhas(senha, usuario.senha);
        if(!senhaValida) {
            return res.status(401).json({ erro: 'Senha inválida'})
        }

        res.json({mensagem: 'Login realizado com sucesso', usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email }});
        
        const token = usuarioModel.gerarTokenJWT(usuario.id);
        res.json({ token, usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email       
        }});
    } catch (error){
        res.status(500).json({ erro: 'Erro ao buscar usuário', detalhe: error.message})
    }
}

const getUsuarioPorId = async (req, res) => {
  const { id } = req.params;
  try {
    const usuario = await usuarioModel.buscarUsuarioPorId(id);

    if (!usuario) {
      return res.status(404).json({ 
        erro: 'Usuário não encontrado'
      });
    }

    res.json(usuario);

  } catch (error) {
    res.status(500).json({ 
      erro: 'Erro ao buscar usuário', 
      detalhe: error.message 
    });
  }
};


// const selecionarTodos = async(req, res) => {
//     try{
//         const movimentacoes = await movimentacModel.selecionarTodos();
//         res.json(movimentacoes)
//     }catch(error){
//         res.status(500).json({ erro: 'Erro ao buscar movimentações', detalhe: error.message})
//     }
// }


const selecionarTodosOsUsuarios = async(req, res) => {
    try{
        const usuarios = await usuarioModel.selecionarTodosOsUsuarios();
        res.status(200).json(usuarios)
    }catch(error){
        res.status(500).json({ erro: 'Erro ao buscar usuários', detalhe: error.message})
    }
} 

module.exports = {
    registrarUsuario,
    loginUsuario,
    getUsuarioPorId,
    selecionarTodosOsUsuarios
};