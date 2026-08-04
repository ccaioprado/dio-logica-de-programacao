// Funções 

torrar()

function torrar(){
    console.log("Torrando pão")
    injetarPao()
}

function injetarPao(){
    console.log("Preparando para injetar o pão")
    console.log("Finalizado")
}

// Funções com parâmetros

torrar("Pão de forma", "Caio")
torrar("Pão integral", "Ryan")

function torrar(pao, nome = "Cliente"){
    console.log("Torrada feita com " + pao)
    console.log("Esse é um pedido de " + nome)
}

// Funções com retorno

// Obter valor de retorno - Opção 1)let resultado = soma(5,5)
// Obter valor de retorno - Opção 2)
console.log("O resultado dessa função é " + soma(5,5))

function soma (numA, numB){
    let somatorio = numA + numB
    return somatorio
    // return numA + numB
}

let userName = "Caio Ryan Prado Sobral"
console.log("Seja bem vindo " + userName)

function getFirstName(name){
    let firstName = name.split(" ")[0]
    return firstName
}