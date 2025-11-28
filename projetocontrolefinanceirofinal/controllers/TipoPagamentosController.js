const TipoPagamentosModel = require('../models/TipoPagamentosModel');

const selecionarTodosPagamentos = async(req, res) => {
    try{
        const tiposPagamentos = await TipoPagamentosModel.selecionarTodosPagamentos();
        res.json(tiposPagamentos)
    }catch(error){
        res.status(500).json({ erro: 'Erro ao buscar movimentações', detalhe: error.message})
    }
}

const incluirPagamento = async (req, res) => {
    const { nome} = req.body;

    try{
        console.log("1");
        const pagamento = await TipoPagamentosModel.incluirPagamento(nome);
        res.status(201).json(pagamento)
    }catch(error){
        res.status(500).json({ error: 'Erro ao registrar', detalhe: error.message});
    }
}

const updatePagamento = async(req, res) => {
    console.log('1')
    const { id} = req.params;
    const { nome_tipo_pagamento } = req.body
    try{    
            const update = await TipoPagamentosModel.updatePagamento(id, {  nome_tipo_pagamento});
            console.log(nome_tipo_pagamento)
            console.log(id)
            res.json(update)
            console.log('2')
    }catch(error){
        res.status(500).json({ erro: 'Erro ao alterar ', detalhe: error.message})
    }
}


const deletarPagamento = async(req, res) => {
    const { id } = req.params
    try{
        await TipoPagamentosModel.deletarPagamento(id)
            res.json({ mensagem: 'Pagamento de {$id} deletada'})
    }catch(error){
        res.status(500).json({ erro: 'Erro ao deletar tipo de pagamento', detalhe: error.message})
    }
}

module.exports ={
    selecionarTodosPagamentos,
    incluirPagamento,
    updatePagamento,
    deletarPagamento
}