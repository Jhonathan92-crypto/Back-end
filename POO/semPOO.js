let nome = "Vanesso";
let idade = 124;
let escola = "SESI";
let nota = [];

let nome2 = "Robertinho";
let idade2 = 120;
let escola2 = "Edgar";
let nota2 =[]

function estudar(aluno){
    console.log(`${aluno}esta estudando`);

}

function fazerProva(aluno,n){
    nota.push(n);
    console.log(`${aluno}fez a prova e tirou ${n}.`);
}

estudar(nome);
fazerProva(nome,10);


estudar(nome2);
fazerProva(nome2 , 7);
