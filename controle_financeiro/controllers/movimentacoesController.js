const movimentacaoModel = require('../models/movimentacoesModel');


const adicionarMovimentacao = async (req , res) => {
    const { id_usuario, tipo, valor, descricao, data_movimentacao, id_tipo_pagamento }
    =req.body;

    try {
        const movimentacao = await 
            movimentacaoModel.criarMovimentacao(id_usuario, tipo, valor, descricao, data_movimentacao, id_tipo_pagamento);
            res.status(201).json(movimentacao);
    }catch (erro) {
        res.status(500).json({
            erro:'Erro ao adicionar movimentação',
            detalhe: error.menssage
        })
    }
}


//a -selecionar todas as movimentaçoes
const selecionarTodos = async (req , res) => {

    try {
       const movimentacoes = await movimentacaoModel.selecionarTodos();
       res.json(movimentacoes);
    }catch (erro) {
        res.status(500).json({
            erro:'Erro ao buscar  movimentação',
            detalhe: error.menssage
        })
    }
}

const selecionarTodosPorId = async (req , res) => {

    const { id } = req.params;

    try{
        const movimentacoes = await movimentacaoModel.selecionarTodosPorId(id);
        res.json(movimentacoes)
    }catch(error){
        res.status(500).json({erro: 'Erro ao selecionar por id' , detalhe: error.menssage})
    }
}


//d- alterar movimentações
const alterarMovimentacao = async (req, res) => {
    const { id } = req.params;
    const { descricao, valor, tipo, id_tipo_pagamento} = req.body;


    try{
        const movimentacaoAlterada = await movimentacaoModel.alterarMovimentacao(id , {descricao, valor, tipo, id_tipo_pagamento});
        res.json(movimentacaoAlterada);
    } catch (erro){
        res.status(500).json({erro: 'Erro ao atualizar movimentação' , detalhe:erro.menssage})
    }
}

// e - deletar movimentacao
const excluirMovimentacao = async(req, res) => {
    const {id} = req.params;

    try{
        await movimentacaoModel.excluirMovimentacao(id);
        res.json({menssage: 'Movimentação excluida com sucesso'})
    }catch(erro){
        res.status(500).json({erro: 'Erro ao excluir movimentação' , detalhe:erro.menssage})
    }
}

module.exports = {
    adicionarMovimentacao,
    selecionarTodos,
    selecionarTodosPorId,
    alterarMovimentacao,
    excluirMovimentacao
}