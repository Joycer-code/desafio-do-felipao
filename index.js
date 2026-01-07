//variáveis
let nome = "Joyce"
let xpDoHeroi = 8000
let mensagem = " "
//Estrutura de decisão que vai apresentar o nome do nível em que o herói está
if (xpDoHeroi<=1000) {
    mensagem= "ferro"
} else if (xpDoHeroi>=1001 && xpDoHeroi<=2000) {
    mensagem = "bronze"
} else if (xpDoHeroi>=2001 && xpDoHeroi<=5000) {
    mensagem = "prata"
} else if (xpDoHeroi>=5001 && xpDoHeroi<=7000) {
    mensagem = "ouro"
} else if (xpDoHeroi>=7001 && xpDoHeroi<=8000) {
    mensagem = "Platina"
} else if (xpDoHeroi>=8001 && xpDoHeroi<=9000) {
    mensagem = "Ascendente"
} else if (xpDoHeroi>=9001 && xpDoHeroi<=10000) {
    mensagem = "Imortal"
} else if (xpDoHeroi>=10001) {
    mensagem = "Radiante"
} else{ 
    console.log('Adicione um número válido')

}
//mensagem de saída informando o nome e o nível do herói
console.log(`O Herói de nome ${nome} está no nível ${xpDoHeroi} ` + mensagem)