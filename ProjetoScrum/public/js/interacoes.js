document.addEventListener('DOMContentLoaded' , () =>{
    const colunas = document.querySelectorAll(".coluna");
    colunas.forEach(coluna => {
        coluna.addEventListener("dragover" , event =>{
            event.preventDefault();
        })
        coluna.addEventListener('drop' , event =>{
            event.preventDefault();
            const id =event.dataTransfer.getData('text');
            const tarefa = document.getElementById(id);
            coluna.appendChild(tarefa);
            fetch("/atualizar" , {
                method:"POST" ,
                headers:{"Content-Type": "application/json"},
                body: JSON.stringify({ id, status: coluna.id})
            })
        })
    });
    document.querySelectorAll(".tarefa").forEach(tarefa =>{
        tarefa.addEventListener("dragstart" , event => {
            event.dataTransfer.setData("text" , tarefa.id);
        })
    })
    document.querySelectorAll(".botao-excluir").forEach(botao =>{
        botao.addEventListener("click" , () => {
            const id = botao.dataset.id;
            fetch(`/excluir/${id}`).then(() => location.reload())
        })
    })
})