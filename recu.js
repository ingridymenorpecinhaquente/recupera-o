//Crie variáveis para armazenar seu nome completo, altura, série e turma. Após isso, mostre no terminal uma mensagem personalizada se apresentando

let nome = "Ingridy Isabeli Vicente Moreira"
let altura = 1.63
let idade = 15  
let serie = 2
let turma = "DSB"

console.log("Olá, meu nome é " + nome + "! Possuo " + idade + " anos!")

/*
"Oi, eu sou a Ingridy, tenho cabelo castanho com luzes 
compridos e ondulado. Estou usando uma blusa preta, e o uniforme da escola
e ao fundo tem computadores com estudantes fazendo recuperação."
*/

//Crie uma lista com 3 esportes que você gosta e mostre-os no terminal, usando o laço de repetição que preferir 


const esporte1 = "Badminton"
const esporte2 = "Volei"
const esporte3 = "Basquete"

// índice:             0        1           2
const esporte = ["Badminton","Volei", "Basquete",]

let contador = 0 // variável de início
while(contador <= 3){ // condição de parada
    console.log(esportes[contador] + " - " + [contador])
    contador = contador + 1 // incremento do laço
}

