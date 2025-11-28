class Estudante{
    estudar() {
        console.log("O estudante está estudando normalmente.");
    }
}

class EstudanteAtleta extends Estudante {
    estudar(){
        console.log("O estudante atleta estuda no horário da noite.");
    }
}

const aluno1 = new Estudante();
const aluno2 = new EstudanteAtleta();

aluno1.estudar(); //"O estudante está estudando normalmente."
aluno2.estudar();//"O estudante atleta estuda no horário da noite."