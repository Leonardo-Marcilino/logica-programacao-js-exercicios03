/* 7. Número Positivo, Negativo ou Zero
Receba um número e determine se ele é positivo, negativo ou zero.
Requisito: Use operadores relacionais e o operador ternário para a
classificação.
 */

function soliciteNumero() {
    let numero = Number(prompt("Informe um numero:"))

    while(isNaN(numero)){
        alert("Dado inválido");
        numero = Number(prompt("Informe um número válido"));
    }

    return numero
}

let numero = soliciteNumero()
console.log(
    numero > 0 ? `O número ${numero} é positivo e maior que zero`
    : numero < 0 ? `O número ${numero} é negativo e menor que zero`
    : `O número ${numero} é zero`)