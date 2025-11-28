class HeroiMarvel {
     constructor(nome, poder , equipe , vida){
        this.nome = nome;
        this.poder= poder;
        this.equipe = equipe;
        this.vida = 100;
    }
    atacar(inimigo){
        inimigo.setVida(inimigo.getVida() - 10);
        console.log(`O heroi ${this.nome} atacou ${inimigo.nome}`);

    }
    cura(){
        this.vida +=20
        console.log(`O ${this.nome} se curou`)
    }

     mostrarStatus(){
        console.log(`O  nome do Heroi é :${this.nome} , seu poder: ${this.poder} , equipe:${this.equipe} ,
            vida : ${this.vida}`);
     }

}

const heroi1 = new HeroiMarvel("BIG Bertha" , "Alterar a massa do corpo" , "Marvel" )
const heroi2 = new HeroiMarvel("Roberto" , "Teia" , "DC");

heroi1.atacar(heroi2);
heroi2.cura();
heroi1.mostrarStatus();
heroi2.mostrarStatus();
