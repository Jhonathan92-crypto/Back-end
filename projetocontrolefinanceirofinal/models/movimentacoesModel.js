const conexao = require('../conexao');

const criarMovimentacao = async (id_usuario, tipo, valor, descricao, data_movimentacao, id_tipo_pagamento) => {
    // 🔑 Normaliza o tipo para sempre "entrada" ou "saida"
    const tipoFormatado = tipo.toLowerCase().trim();

    const query = `
        INSERT INTO movimentacoes 
            (id_usuario, tipo, valor, descricao, data_movimentacao, id_tipo_pagamento) 
        VALUES($1, $2, $3, $4, $5, $6) 
        RETURNING *
    `;
    const valores = [id_usuario, tipoFormatado, valor, descricao, data_movimentacao, id_tipo_pagamento];

    const { rows } = await conexao.query(query, valores);
    return rows[0];
};

const selecionarTodasMovimentacoes = async () => {
    const query = 'SELECT * FROM movimentacoes';
    const { rows } = await conexao.query(query);
    return rows;
};

// f) select para geração do relatorio
const getMovimentacaoUsuarioTipo = async () => {
    const query = `
        SELECT m.id, 
               m.descricao, 
               m.valor, 
               LOWER(TRIM(m.tipo)) AS tipo, -- 🔑 garante padronização
               m.data_movimentacao, 
               m.id_usuario, 
               u.nome, 
               tp.nome_tipo_pagamento
        FROM movimentacoes m 
        LEFT JOIN usuarios u ON m.id_usuario = u.id 
        LEFT JOIN tipo_pagamentos tp ON m.id_tipo_pagamento = tp.id_tipo_pagamento
    `;
    const { rows } = await conexao.query(query);
    return rows;
};

const alterarMovimentacao = async(id, dados) => {
    const { descricao, valor, tipo, id_tipo_pagamento } = dados;
    const tipoFormatado = tipo.toLowerCase().trim();

    const query = `
        UPDATE movimentacoes
        SET descricao = $1, valor = $2, tipo = $3, id_tipo_pagamento = $4
        WHERE id = $5 
        RETURNING *
    `;

    const { rows } = await conexao.query(query, [descricao, valor, tipoFormatado, id_tipo_pagamento, id]);
    return rows[0];
};

const deletarMovimentacao = async(id) => {
    const query = 'DELETE FROM movimentacoes WHERE id = $1';
    await conexao.query(query, [id]);
};

const selecionarPorId = async(id) => {
    const query = `
        SELECT id, descricao, valor, LOWER(TRIM(tipo)) AS tipo, data_movimentacao, id_usuario, id_tipo_pagamento
        FROM movimentacoes 
        WHERE id_usuario = $1
    `;
    const { rows } = await conexao.query(query, [id]);
    return rows;
};

const buscarDadosGraficoTipoPagamento = async(id) => {
    const query = `
        SELECT tp.nome_tipo_pagamento AS nome_tipo_pagamento,
               SUM(m.valor) AS total_gasto
        FROM movimentacoes AS m
        JOIN tipo_pagamentos AS tp ON m.id_tipo_pagamento = tp.id_tipo_pagamento
        WHERE m.id_usuario = $1
        GROUP BY tp.nome_tipo_pagamento
        ORDER BY total_gasto DESC;
    `;
    const { rows } = await conexao.query(query, [id]);
    return rows;
};

const buscarDadosGraficoTipoMovimentacao = async (id) => {
    const query = `
        SELECT LOWER(TRIM(m.tipo)) AS tipo_movimentacao, -- 🔑 padroniza
               SUM(m.valor) AS total
        FROM movimentacoes AS m
        WHERE m.id_usuario = $1
        GROUP BY LOWER(TRIM(m.tipo))
        ORDER BY total DESC;
    `;
    const { rows } = await conexao.query(query, [id]);
    return rows;
};

module.exports = {
    criarMovimentacao,
    selecionarTodasMovimentacoes,
    alterarMovimentacao,
    deletarMovimentacao,
    selecionarPorId,
    getMovimentacaoUsuarioTipo,
    buscarDadosGraficoTipoMovimentacao,
    buscarDadosGraficoTipoPagamento
};
