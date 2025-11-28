const conexao = require('../conexao');

const criarMovimentacao = async (id_usuario, tipo , valor, descricao, data_movimentacao, id_tipo_pagamento) => {
    const  query ='INSERT INTO movimentacoes (id_usuario, tipo, valor, descricao, data_movimentacao, id_tipo_pagamento) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *';
    const valores = [id_usuario, tipo, valor, descricao, data_movimentacao, id_tipo_pagamento];

    const { rows } =  await conexao.query (query, valores);
    return rows[0];
};

//a- selecionar todos as movimentaçoes
const selecionarTodos = async () => {
    const query = 'SELECT * FROM movimentacoes  *';
    const {rows} = await conexao.query(query);
    return rows;
}


  const selecionarTodosPorId = async (id) => {
        const query = 'SELECT * FROM movimentacoes WHERE id = $1'
        await conexao.query(query, [id]);
    }



//d-alterar movimentacao
const alterarMovimentacao = async (id , dados) => {
    const {descricao, valor, tipo, id_tipo_pagamento} = dados;
    const query = `UPDATE movimentacoes SET descricao = $1, valor= $2, tipo = $3, id_tipo_pagamento = $4 WHERE id = $5 RETURNING *`
    const { rows } = await conexao.query(query, [descricao, valor, tipo, id_tipo_pagamento, id]);
    return rows[0]
}



// e - deletar movimentacao
const excluirMovimentacao = async (id) => {
    const excluirMovimentacao = async (id) => {
        const query = 'DELETE FROM movimentacoes WHERE id = $1'
        await conexao.query(query, [id]);
    }
}
module.exports = {
    criarMovimentacao,
    selecionarTodos,
    selecionarTodosPorId,
    alterarMovimentacao,
    excluirMovimentacao
}