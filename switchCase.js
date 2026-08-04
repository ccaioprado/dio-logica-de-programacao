// Switch case 

let fruta = "Banana"

switch(fruta){
    case "Laranja":
        console.log("Suco de laranja")
        console.log("Segunda opção")
    break //Isso faz com as linhas abaixo não sejam executadas

    case "Banana":
    case "Morango":
        console.log("Vitamina de " + fruta)
    break
    case "Maçã":
        console.log("Suco de Maçã")
    break

    // Caso não encontre a opção, ele executa o default
    //Não é obrigatório
    default: 
    console.log("Suco genérico")
} 