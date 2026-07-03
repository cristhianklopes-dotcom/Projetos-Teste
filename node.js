const prompt = require("prompt-sync")()

let notas = Number(prompt("Digite sua nota: "))
let soma = 0
let media = 0
let contador = 0

while (notas != -1) {
    if (notas >= 11 || notas <= -2) {
        console.log("Notas invalidas")
        break
    } else {
        soma += notas
        contador++

    }
    media = soma / contador
    notas = Number(prompt("Digite sua nota: "))

}
console.log(`Soma: ${soma}`)
console.log(`Quantidade: ${contador}`)
console.log(`Média: ${media}`)