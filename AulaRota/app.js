require('dotenv').config();
const express = require('express');
const cors = require('cors');
const produtoRoutes = require('./routes/produtoRoutes.js');

const app = express();

app.use(cors());
app.use(express.json());
app.get('/', (req, res) => {
    res.send(`API funcionando!`)
});

app.use('/produtos', produtoRoutes);

const port = 3000;
app.listen(port, () => {
    console.log(`Servidor executando em: http://localhost:${port}`)
})