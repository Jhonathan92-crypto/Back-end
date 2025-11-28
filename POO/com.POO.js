//criação da classe estudante
class Estudante {
    //Método construtor - onde são passados os atributos da classe
    constructor(nome , idade , escola){
        this.nome = nome;
        this.idade= idade;
        this.escola = escola;
        this.notas =[];
    }
    
    //métodos da classe
    estudar(){
        console.log(`${this.nome} esta estudando na ${this.escola}.`)
    }

    fazerProva(nota){
        this.notas.push(nota);
        console.log(`${this.nome} fez a prova e tirou ${nota}.`);
    }
     
}


//istanciando objetos
const aluno1 = new Estudante("Afonso" , 17 , "SESI");
const aluno2 = new Estudante("Alfred" , 16 , "SESI");

//chamando os métodos
aluno1.estudar();
aluno1.fazerProva(8);
aluno2.fazerProva(7);
