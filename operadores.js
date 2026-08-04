// Operação de adição   
let idade = 30
console.log("Valor da variável " + idade)

idade = 30 + 6
console.log("Operação de adição "+ idade)

idade = 30 - 6
console.log("Operação de subtração " + idade)

// Operação de subtração
let primeiroNumero = 1000
let segundoNumero = 23

console.log(primeiroNumero - segundoNumero)

//Operação de multiplicação 
let precoProduto = 100.99
let precoComTaxa = precoProduto * 2
console.log("O preço do produto com taxa é " + precoComTaxa)

//Operação de multiplicação
let multiplicador = 4
let multiplicando = 12
let produto = multiplicador * multiplicando

console.log("Resultado da multiplicação é "+ produto)

multiplicador = 8
let produto = multiplicador * multiplicando
console.log("Resultado da multiplicação é "+ produto)

//Operação de divisão
let notaMercado = 50
let pessoasParaDividr = 2
console.log("Operação de divisão: " + notaMercado / pessoasParaDividr)

//Operação de calculo resto 
let calculo = 10 % 3
console.log(calculo)

// Operação de incremento 
let contador = 1 

contador = contador + 1
contador++

// Operação de decrento
contador = contador - 1
contador-- 

// Operação de adesão com incremento 
let preco = 10 
preco = preco + 5
preco += 5

// Escopo 
let resultado = 2 * 5 + 5
let resultado = 2 * (5 + 5)
let resultado = 2 * ((5 + 5) + 10)

console.log

// Operadores igual e diferente
let cpfValido = "111.222.333-44"
let cpfUsuario = "111.222.333.-45"
let ehCpfValido = cpfValido == cpfUsuario 
let ehCpfValido = cpfValido === cpfUsuario 
let ehCpfValido = cpfValido !== cpfUsuario 

console.log()


// Operadores maior ou menor

let idadeDeCorte = 50
let idadeUsuario = 45

let EhTerceiraIdade = idadeUsuario > idadeDeCorte
console.log(EhTerceiraIdade)

let EhTerceiraIdade = idadeUsuario < idadeDeCorte
console.log(EhTerceiraIdade)

// And &&

let idade = 17 

let vistoVerificado = true

console.log((idade >= 18) && (vistoVerificado === true))


// And (&&) - 100 moedas coletadas e 1 item estrela
let moedasColetadas = 100

let item = "Estrela"

let resultado = (moedasColetadas === 100) && (item === "Estrela")
console.log(resultado)


// Or (||) - Nosso boneco só pode sair sem chuva ou com guarda-chuva

let tempo = "Sol"

let item = "Guarda-chuva"

let podeSair = (tempo != "Chuva") || (item === "Guarda-chuva")

console.log("Nosso personagem pode sair?" + podeSair)

// Not (!) - Nega uma afirmação
let tempo = "chuva"

let resultado = tempo === "chuva"

console.log(!!resultado)