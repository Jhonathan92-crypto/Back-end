const movimentacaoModel = require('../models/movimentacoesModel');

const adicionarMovimentacao = async (req, res) => {
    const { id_usuario, tipo, valor, descricao, data_movimentacao, id_tipo_pagamento } = req.body;

    try{
        const movimentacao = await
            movimentacaoModel.criarMovimentacao(id_usuario, tipo, valor, descricao, data_movimentacao, id_tipo_pagamento);
        res.status(201).json(movimentacao);
    }catch (error) {
        res.status(500).json({ erro: 'Erro ao adicionar movimentação', detalhe: error.message})
    }
}

const selecionarTodasMovimentacoes = async(req, res) => {
    try{
        const movimentacoes = await movimentacaoModel.selecionarTodasMovimentacoes();
        res.json(movimentacoes)
    }catch(error){
        res.status(500).json({ erro: 'Erro ao buscar movimentações', detalhe: error.message})
    }
}

// f) select para geração do relatorio 
const getMovimentacaoUsuarioTipo = async(req, res) => {
    try{
        const movimentacoes = await movimentacaoModel.getMovimentacaoUsuarioTipo();
        res.json(movimentacoes)
    }catch(error){
        res.status(500).json({ erro: 'Erro ao buscar movimentações', detalhe: error.message})
    }
}

const alterarMovimentacao = async(req, res) => {
    const { id } = req.params;
    const { descricao, valor, tipo, id_tipo_pagamento } = req.body
    try{
            const movimentacaoAlterada = await movimentacaoModel.alterarMovimentacao(id, { descricao, valor, tipo, id_tipo_pagamento });
            res.json(movimentacaoAlterada)
    }catch(error){
        console.log(movimentacaoAlterada)
        res.status(500).json({ erro: 'Erro ao alterar movimentação', detalhe: error.message})
    }
}

const deletarMovimentacao = async(req, res) => {
    const { id } = req.params
    try{
        await movimentacaoModel.deletarMovimentacao(id)
            res.json({ mensagem: 'Movimentação deletada'})
    }catch(error){
        res.status(500).json({ erro: 'Erro ao deletar movimentação', detalhe: error.message})
    }
}

const selecionarPorId = async(req, res) => {
    const { id } = req.params;
    try{
        const movimentacoes = await movimentacaoModel.selecionarPorId(id)
        res.status(200).json(movimentacoes)
    }
    catch(error){
        res.status(500).json({ erro: 'Erro ao buscar movimentações do usuário', detalhe: error.message})
    }
}


const getDadosGraficoTipoPagamento = async (req, res) => {
    const { id } =req.params;
    try{
        const dadosBrutos = await movimentacaoModel.buscarDadosGraficoTipoPagamento(id);

        if(!dadosBrutos || dadosBrutos.length === 0){
            return res.status(200).json({
                labels: [],
                datasets: []
            });
        }
        const gerarCores = (numCores) => {
            const cores = [];
            for (let i=0; i < numCores; i++){
                const r = Math.floor(Math.random() * 255);
                const g = Math.floor(Math.random() * 255);
                const b = Math.floor(Math.random() * 255);

                cores.push(`rgba(${r}, ${g}, ${b})`);
            }
            return cores;
        };
        const dadosFormatados ={
            labels: dadosBrutos.map(item => item.nome_tipo_pagamento),
            datasets:[{
                label: 'Despesas por Tipo de Pagamento',
                data:dadosBrutos.map(item => parseFloat(item.total_gasto)),
                backgroundColor: gerarCores(dadosBrutos.length),
                borderColor: 'rgba(255, 255, 255, 0.8)',
                borderWidth: 1
            },],
        }

        res.json(dadosFormatados);
    }catch (error) {
        res.status(500).json({ erro: 'Erro ao buscar dados para o gráfico' , detalhe: error.message})
    }
};


const getDadosGraficoTipoMovimentacao = async (req, res) => {
    const { id } = req.params;

    try{
        const dadosBrutos = await movimentacaoModel.buscarDadosGraficoTipoMovimentacao(id);

        if (!dadosBrutos || dadosBrutos.length === 0){
            return res.status(201).json({
                labels: [],
                datasets: []
            })
        }

        const gerarCores = (numCores) => {
            const cores = [];
            for (let i=0 ; i < numCores; i++) {
                const r = Math.floor(Math.random() * 255);
                const g = Math.floor(Math.random() * 255);
                const b = Math.floor(Math.random() * 255);
                cores.push(`rgba(${r}, ${g}, ${b}, 0.6)`);
            }
            return cores;
        }
        const dadosFormatados ={
            labels: dadosBrutos.map(item => item.tipo_movimentacao),
            datasets: [{
                label: 'Total por Tipo de Movimentação',
                data: dadosBrutos.map(item => parseFloat(item.total)),
                backgroundColor: gerarCores(dadosBrutos.length),
                borderColor: 'rgba(255, 255, 255, 0.8)',
                borderWidth: 1,
            }],
        };
        res.json(dadosFormatados);
    }catch (error) {
        res.status(500).json({ erro: 'Erro ao buscar dados para o grafico' , detalhe: error.message})
    }
}

module.exports = {
    adicionarMovimentacao,
    selecionarTodasMovimentacoes,
    alterarMovimentacao,
    deletarMovimentacao,
    selecionarPorId,
    getMovimentacaoUsuarioTipo,
    getDadosGraficoTipoPagamento,
    getDadosGraficoTipoMovimentacao
}