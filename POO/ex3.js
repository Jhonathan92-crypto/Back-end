class HeroiMarvel {
    constructor(nome, poder, equipe) {
      this.nome = nome;
      this.poder = poder;
      this.equipe = equipe;
      this._vida = 100; // atributo encapsulado
    }
 
    // Getter para acessar a vida
    get vida() {
      return this._vida;
    }
 
    // Setter para modificar a vida garantindo os limites entre 0 e 100
    set vida(valor) {
      if (valor > 100) {
        this._vida = 100;
      } else if (valor < 0) {
        this._vida = 0;
      } else {
        this._vida = valor;
      }
    }
 
    // Método de ataque: reduz a vida do inimigo em 10 pontos
    atacar(inimigo) {
      // Diminui a vida do inimigo utilizando o setter
      inimigo.vida = inimigo.vida - 10;
      console.log(`${this.nome} atacou ${inimigo.nome}! Vida de ${inimigo.nome}: ${inimigo.vida}`);
    }
 
    // Método de cura: aumenta a vida do herói em 20 pontos
    curar() {
      this.vida = this.vida + 20;
      console.log(`${this.nome} se curou! Vida atual: ${this.vida}`);
    }
 
    // Exibe o status do herói
    mostrarStatus() {
      console.log(`Herói: ${this.nome} | Vida: ${this.vida} | Equipe: ${this.equipe}`);
    }
  }
 
  // Testando a classe com dois heróis
  const homemAranha = new HeroiMarvel("Homem-Aranha", "Sentido Aranha", "Vingadores");
  const ironMan = new HeroiMarvel("Homem de Ferro", "Armadura Tecnológica", "Vingadores");
 
  // Homem-Aranha ataca o Homem de Ferro
  homemAranha.atacar(ironMan);
 
  // Homem de Ferro ataca o Homem-Aranha
  ironMan.atacar(homemAranha);
 
  // Cada herói se cura
  homemAranha.curar();
  ironMan.curar();
 
  // Exibindo os status após as ações
  homemAranha.mostrarStatus();
  ironMan.mostrarStatus();
 
  // Testando os limites de vida com os setters
  console.log("\nTestando limites de vida:");
  homemAranha.vida = 120; // Tenta atribuir um valor acima de 100
  console.log(`Vida do ${homemAranha.nome} após tentar definir 120: ${homemAranha.vida}`);
 
  homemAranha.vida = -10; // Tenta atribuir um valor abaixo de 0
  console.log(`Vida do ${homemAranha.nome} após tentar definir -10: ${homemAranha.vida}`);
 