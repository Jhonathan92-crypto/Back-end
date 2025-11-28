const conexao = require('../conexao');
const bcrypt = require('bcrypt');

const criarUsuario = async (nome, email, senhaHash) => {
    const query = 'INSERT INTO usuarios (nome, email, senha) VALUES ($1, $2, $3) RETURNING id, nome, email;'
    const valores = [nome, email, senhaHash]

    const { rows } = await conexao.query(query, valores);

    return rows[0];
};

const buscarUsuarioPorEmail = async (email) => {
    const query = 'SELECT id, nome, email, saldo, senha FROM usuarios WHERE email = $1'
    const { rows } = await conexao.query(query, [email]);
    return rows[0];
};

const buscarUsuarioPorId = async (id) => {
    const query = 'SELECT id, nome, email, saldo, senha FROM usuarios WHERE id = $1'
    const { rows } = await conexao.query(query, [id]);
    return rows;
};  

const gerarSenhaHash = async (senha) => {
    return bcrypt.hash(senha, 10);
}

const compararSenhas = async (senha, senhaHash) => {
    return bcrypt.compare(senha, senhaHash);
};

// const selecionarTodos = async () => {
//     const query = 'SELECT * FROM movimentacoes ';

//     const { rows } = await conexao.query(query);
//     return rows;
// }

const selecionarTodosOsUsuarios = async() => {
    const query = 'SELECT * FROM usuarios'

    const { rows } = await conexao.query(query)
    return rows;
}

module.exports = {
    criarUsuario,
    buscarUsuarioPorEmail,
    buscarUsuarioPorId,
    gerarSenhaHash,
    compararSenhas,
    selecionarTodosOsUsuarios
}