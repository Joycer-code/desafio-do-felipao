torrar("pão de forma" , undefined , 20.00)// eu atribui um argumento para esse parâmetro {é como se eu tivesse atribuido um valor para uma variável}
torrar("pão de integral",undefined,  35.00 ) //gambiarra não recomendada mas que funciona, ela deixa eu não seguir necessariamente a ordem definida lá embaixo pelos meus parâmetros sendo assim eu não preciso colocar o meu valor opcional no final dos parâmetros ex: ao invés de function torrar(apareceNomeDoPao, valor , nome = "cliente") eu posso fazer -> function torrar(apareceNomeDoPao , nome = "cliente", valor)

function torrar(apareceNomeDoPao , nome = "cliente", valor){ //se eu não passar nenhum nome minha função vai pegar o valor que eu atrubui no parâmetro nesse caso ela vai pegar o nome cliente e acrescentar ao pão integral//é como declarar uma variável, chamamos parâmetros quando queremos que a mesma função tenha resultados diferentes
    console.log("torrada feita com " + apareceNomeDoPao)
    console.log("Pedido feito por " + nome)
    console.log("o valor total é " + valor)
} 
//se você tiver valor opcionais como por exemplo cliente , coloque eles no final do parâmetro para evitar erros
//toda variavel que eu declaro dentro de uma função só existe dentro dela sendo assim não é possível pegar a variavel que está dentro da minha função
//quando eu chamo a minha função torrar eu digo que dentro dela vai estar escrito "pão de forma e pão integral" 
// como eu tenho dois pedidos ao chamar minha função a ação da minha função vai ser escrever "torrada feita com " e concatenar com o que foi escrito lá em cima dentro dos parênteses torrar("pão de forma") e torra('pão integral')
//é quase a mesma lógica de quando eu utilizei a variavel vazia e acrescentei valor a ela no IF e ELSE IF

createStringConnection("db_products", "Joyce" , 2345)
function createStringConnection(dataBaseName, user, pass){
    console.log(`conect:DBCONNECT;${user};pass${pass};initialdatabase=${dataBaseName}`)
} // utilizando interpolção ${ }

let resultado = soma (5, 5) // estou atribuindo pra uma variável o resultado de uma função

function soma(numA, numB) { // cada um dos meus parãetros está valendo cinco pois foi o que eu defini no meu argumento ao chamar a função
    let somatorio = numA + numB
    return somatorio //return guarda o valor sem exibir ele a menos que seja solicitado e no caso eu pedi o valor no meu console.log fora da minha função
} 
//uma função só pode retornar {RETURN} um objeto por vez ou valor por vez, seja o resultado de uma expressão seja um texto e etc 
console.log(`O resultado dessa função é igual ${resultado}`)

//utilizando split de corte ao encontrar um espaço " "
let userName = getFirstName("Joyce Soares Ramos") // não é preciso colocar let ao utilizar a mesma variável pela segunda vez
console.log(`Seja bem vinda ${userName}`)

function getFirstName(name){
    let firstName = name.split(" ")[2] //fatia nosso texto de acordo com um caractere de corte; guarda o texto dentro de um vetor toda vez que ele encontrar uma regra de corte ,nesse caso, um espaço " " (ele vai me retornar o nome "Ramos" pois ao utilizar o split eu fiz com que cada vez que eu desse espaço " " entre o meu texto ele se transformasse num "parágrafo' dentro de um vetor então eu selecionei o parágrafo [2] que amostra o sobrenome Ramos)
    return firstName
}
/*utilizando split de corte ao encontrar um traço"-"

<!--userName = getFirstName("Joyce-Soares-Ramos", "-")
console.log(`Seja bem vinda ${userName}`)
function getFirstName(name , char){
    let firstName = name.split(splitChar)[1]
    return firstName
}*/