const db = require('../conexao');

class TarefaModel {
    static async listarTarefas(){
        const snapshot = await db.collection('tarefas').get();
        return snapshot.docs.map(doc => ({
            id: doc.id,
             ...doc.data()
        }));    
    }


static async adicionarTarefa(titulo) {
    const novaTarefa = {titulo , status:  'Prevista'};
    const docRef = await db.collection('tarefas').add(novaTarefa);
    return{ id: docRef.id, ...novaTarefa };
}

static async atualizarTarefa(id , status){
    await db.collection('tarefas').doc(id).update({ status})
}

static async excluirTarefa(id){
    await db.collection('tarefas').doc(id).delete();
    }
}

module.exports = TarefaModel;
