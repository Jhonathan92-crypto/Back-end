const TarefaModel = require('../models/tarefaModel.js');


class TarefaController {
    static async listar(req, res){
        const tarefas = await TarefaModel.listarTarefas();
        res.render('index' , {tarefas})
   }

   static async adicionar(req , res){
    const { titulo } = req.body;
    await TarefaModel.adicionarTarefa(titulo);
    res.redirect('/');
   }
   static async atualizar(req , res){
    const { id, status} = req.body;
    await TarefaModel.atualizarTarefa(id, status);
    res.sendStatus(200);
   }

   static async excluir(req , res){
    const { id } = req.params;
    await TarefaModel.excluirTarefa(id);
    res.redirect('/');
   }
}


module.exports = TarefaController;