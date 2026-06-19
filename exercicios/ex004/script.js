/* 
4. Comparação de Idades
Escreva um programa que compara as idades de duas pessoas e exibe
quem é mais velho ou se têm a mesma idade.
Requisito: Use operadores relacionais e o operador ternário para a
comparação.

*/

function solicitaIdade() {
    let idade = Number(prompt("Informe sua idade:"))
    while (isNaN(idade) || idade <= 0) {
        alert("Dado incorreto");
        idade = Number(prompt("Informe uma idade valida"))
    }
    return idade
}

function compareIdade(valor1, valor2) {
    if (valor1 === valor2) {
        return "Eles têm a mesma idade"
    } else {
        return valor1 > valor2 ? "A pessoa 1 é mais velha" : "A pessoa 2 é mais velha"
    }
}

let idade1 = solicitaIdade()
let idade2 = solicitaIdade()

console.log(`A Pessoa 1: ${idade1} anos e a Pessoa 2: ${idade2} anos (${compareIdade(idade1, idade2)})`)





