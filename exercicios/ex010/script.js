/* 

10.Verificação de Número Par ou Ímpar
Escreva um programa que recebe um número e verifica se ele é par ou
ímpar.
Requisito: Use o operador de resto % e o operador ternário para retornar
"Par" ou "Ímpar".

*/

function soliciteNumero(){
    let numero = Number(prompt("Informe um número:"))
    while(isNaN(numero)){
        alert("Dado inválido")
        numero = Number(prompt("Informe um número válido"))
    }

    return numero
}

let numero = soliciteNumero()


console.log(`O número ${numero} é ${numero % 2 === 0 ? "par" : "ímpar"}`)