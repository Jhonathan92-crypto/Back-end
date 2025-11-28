class Mamífero {
    constructor(nome , espécie){
        this.nome = nome;
        this.espécie = espécie;
    }
    amamentar(){
        console.log("O mamifero está amamentando.");
    }
}

class Cachorro extends Mamífero{
    latir(){
        console.log(`${this.nome} está latindo.`)
    }
}


class Gato extends Mamífero{
    miar(){
        console.log(`${this.nome} está latindo.`)
    }
}

const cachorro = new Cachorro("HotDog" , "cachorro");
const gato = new Gato("Nhonho" ,"gato" );

cachorro.amamentar();
cachorro.latir()
gato.amamentar();
gato.miar();