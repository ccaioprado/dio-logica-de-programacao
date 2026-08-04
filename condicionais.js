// If (Se) e Else (Senão)

let ehLigado = false

if(ehLigado){
    console.log("Executou comando")
}

let possuiOvos = false

let itensComprados = ""

if(possuiOvos){
    itensComprados = "Leite"
}else{
    console.log("Passou na sessão de congelados")
    itensComprados = "Lasanha Congelada"
}

console.log("Itens comprados: " + itensComprados)

// Else if
let nivelDeFome = 1

if(nivelDeFome === 1){
    console.log("Você está com pouca fome")
}else if(nivelDeFome === 2){
    console.log("Você está com fome moderada")
}else{
    console.log("Você está com muita fome")
}