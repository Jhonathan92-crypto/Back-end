require('dotenv').config();
const express = require('express');
const cors = require('cors');
const conexao = require('./conexao');
const  usuariosRoutes = require('./routes/usuariosRoutes');
const movimentacoesRoutes = require('./routes/movimentacoesRoutes');

const app = express();


//Middlewares
app.use(cors());//Habilita CORS
app.use(express.json());//Permite receber Json no body das requisições


//rotas
app.use('/usuarios' , usuariosRoutes);
app.use('/movimentacoes' , movimentacoesRoutes);


//Rota para teste de conexão
app.get('/', (req,res) => {
    res.send('API funcionando!');
});

//inicia 
const port = 3000;
app.listen(port, () => {
    console.log(`Servidor executando em:http://localhost:${port}`);
});


