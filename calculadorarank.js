let victories = 1002
let defeats = 7

function victoriesDefeats(victories, defeats) {

let rankVictories = victories - defeats
let message = " ";

if (victories <= 10) {
         message = "Ferro"; 
    } else if (victories>=11 && victories<=20) {
         message = "Bronze";
    } else if (victories>=21 && victories<=50) {
         message = "Prata";
    } else if (victories>=51 && victories<=80) {
         message = "Ouro";
    } else if (victories>=81 && victories<=90) {
         message = "Diamante";
    } else if (victories>=91 && victories<=100) {
         message = "Lendário"; 
    } else {
     message = "Imortal";
    }
    return `O herói tem um saldo de ${rankVictories} e está no nível ${message}`
}

console . log(victoriesDefeats(victories, defeats))