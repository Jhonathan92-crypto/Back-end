//criar o arquivo encapsulamento  
class Estudante {
    constructor(nome , idade){
        this.nome = nome;
        this.idade = idade;
        let _notas = [];//variável privada

        this.adcionarNota = function(nota) {
            _notas.push(nota);
        };
         //encapsulamento
        this.mostrarNotas = function(){
            return _notas;
        };
    }
}

const aluno = new Estudante("Carla" , 17);
aluno.adcionarNota(5);
console.log(aluno.mostrarNotas());//mostra a nota mas não permite o acesso direto permitido.
console.log(`Nome :${aluno.nome}`);//acesso direto permitido