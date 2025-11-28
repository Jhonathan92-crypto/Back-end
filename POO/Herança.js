//classe pai ou superclasse 
class Estudante {
    //Método construtor - onde são passados os atributos da classe
    constructor(nome , idade , escola){
        this.nome = nome;
        this.idade= idade;
        this.escola = escola;
        this.notas =[];
    }
    
    //métodos da classe pai
    estudar(){
        console.log(`${this.nome} esta estudando no ${this.escola}.`)
    }

    fazerProva(nota){
        this.notas.push(nota);
        console.log(`${this.nome} fez a prova e tirou ${nota}.`);
    }
     
}

//classe filha ou subclasse 
class EstudanteAtleta extends Estudante {
    constructor(nome, idade , escola , esporte){
        //chamada do construtor da classe pai 
        super(nome, idade , escola);
        this.esporte = esporte;
    }
   
    treinar(){
        console.log(`${this.nome} está treinando ${this.esporte}.`);
    }
}

const atleta = new EstudanteAtleta("Lucas" , 18 , "SESI" , "Futbol");

//chamando metodo da classe pai
atleta.estudar();
//chamando metodo da classe filha
atleta.treinar();

