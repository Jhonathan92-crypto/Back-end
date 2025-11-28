const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const tarefaRoutes = require('./routes/tarefaRoutes');
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use('/', tarefaRoutes);

const porta = 3000;
app.listen(porta, () => {
console.log(`Servidor executando em: http://localhost:${porta}`);
});