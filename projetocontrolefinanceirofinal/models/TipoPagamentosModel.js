const conexao = require('../conexao');
const express = require('express');
const router = express.Router();

const selecionarTodosPagamentos = async () => {
    const query = 'SELECT * FROM tipo_pagamentos ';

    const { rows } = await conexao.query(query);
    return rows;
}

const incluirPagamento = async (nome) => {
    const query = 'INSERT INTO tipo_pagamentos (nome_tipo_pagamento) VALUES ($1) RETURNING id_tipo_pagamento, nome_tipo_pagamento'
    const valores = [nome]

    const { rows } = await conexao.query(query, valores);

    return rows[0];
};

const updatePagamento = async(id_tipo_pagamento, dados) => {
    const {nome_tipo_pagamento } = dados
    const query =`
        UPDATE tipo_pagamentos
        SET nome_tipo_pagamento = $1
        WHERE id_tipo_pagamento = $2 RETURNING*
    `;
    console.log(id_tipo_pagamento)
    const { rows } = await conexao.query(query, [nome_tipo_pagamento, id_tipo_pagamento]);
    return rows[0];
}

const deletarPagamento = async(id) => {
    const query = 'DELETE FROM tipo_pagamentos WHERE id_tipo_pagamento = $1';
    await conexao.query(query, [id])
}

module.exports ={
    selecionarTodosPagamentos,
    incluirPagamento,
    deletarPagamento
}