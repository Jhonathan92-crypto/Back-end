const {
  listarProdutos,
  buscarProdutoPorId,
  criarProduto,
  atualizarProduto,
  excluirProduto
} = require('../modells/produtoModel.js');

// READ - listar todos
async function getProdutos(req, res) {
  try {
    const produtos = await listarProdutos();
    res.json(produtos);
  } catch (erro) {
    res.status(500).json({ erro: "Erro ao listar produtos", detalhes: erro.message });
  }
}

// READ - buscar por ID
async function getProduto(req, res) {
  try {
    const { id } = req.params;
    console.log("Buscando produto ID:", id);

    const produto = await buscarProdutoPorId(id);
    console.log("Produto encontrado:", produto);

    if (!produto) {
      return res.status(404).json({ erro: "Produto não encontrado" });
    }

    res.json(produto); // agora deve chegar ao Bruno corretamente

  } catch (erro) {
    console.error("Erro no getProduto:", erro);
    res.status(500).json({ erro: "Erro ao buscar produto", detalhes: erro.message });
  }
}

// CREATE
async function postProduto(req, res) {
  try {
    const { nome, preco } = req.body;
    if (!nome || !preco) {
      return res.status(400).json({ erro: "Campos 'nome' e 'preco' são obrigatórios." });
    }
    const novo = await criarProduto(nome, preco);
    res.status(201).json(novo);
  } catch (erro) {
    res.status(500).json({ erro: "Erro ao criar produto", detalhes: erro.message });
  }
}

// UPDATE
async function putProduto(req, res) {
  try {
    const { id } = req.params;
    const { nome, preco } = req.body;

    const atualizado = await atualizarProduto(id, nome, preco);
    if (!atualizado) {
      return res.status(404).json({ erro: "Produto não encontrado" });
    }

    res.json(atualizado);
  } catch (erro) {
    res.status(500).json({ erro: "Erro ao atualizar produto", detalhes: erro.message });
  }
}

// DELETE
async function deleteProduto(req, res) {
  try {
    const { id } = req.params;
    await excluirProduto(id);
    res.json({ mensagem: "Produto excluído com sucesso!" });
  } catch (erro) {
    res.status(500).json({ erro: "Erro ao excluir produto", detalhes: erro.message });
  }
}

module.exports = {
  getProdutos,
  getProduto,
  postProduto,
  putProduto,
  deleteProduto
};
