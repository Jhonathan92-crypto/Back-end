const  pool  = require('../conexao.js');

async function listarProdutos() {
  const result = await pool.query('SELECT * FROM produtos');
  return result.rows;
}

async function buscarProdutoPorId(id) {
  const result = await pool.query('SELECT * FROM produtos WHERE id = $1', [id]);
  return result.rows[0];
}

async function criarProduto(nome, preco) {
  const result = await pool.query(
    'INSERT INTO produtos (nome, preco) VALUES ($1, $2) RETURNING *',
    [nome, preco]
  );
  return result.rows[0];
}

async function atualizarProduto(id, nome, preco) {
  const result = await pool.query(
    'UPDATE produtos SET nome = $1, preco = $2 WHERE id = $3 RETURNING *',
    [nome, preco, id]
  );
  return result.rows[0];
}

async function excluirProduto(id) {
  await pool.query('DELETE FROM produtos WHERE id = $1', [id]);
}

module.exports = {
  listarProdutos,
  buscarProdutoPorId,
  criarProduto,
  atualizarProduto,
  excluirProduto
};
