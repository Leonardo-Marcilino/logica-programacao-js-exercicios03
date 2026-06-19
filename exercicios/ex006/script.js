/* 
Receba o peso e a altura de uma pessoa e calcule o IMC (peso / altura²).
Classifique o IMC em: "Abaixo do peso" (IMC < 18.5), "Peso normal" (18.5 24.9), "Sobrepeso" (25 - 29.9), ou "Obesidade" (IMC ≥ 30).
*/

function soliciteAltura() {
    let valor = Number(prompt("Informe sua altura"));

    while (isNaN(valor) || valor <= 0) {
        alert("Dado incorreto")
        valor = Number(prompt("Informe uma altura valida"));
    }

    return valor
}
function solicitePeso() {
    let valor = Number(prompt("Informe seu peso"));

    while (isNaN(valor) || valor <= 0) {
        alert("Dado incorreto")
        valor = Number(prompt("Informe um peso valido"));
    }
    return valor
}

function calculeImc(peso, altura) {
    let calculoImc = peso / (altura ** 2)
    return calculoImc
}


let altura = soliciteAltura()
let peso = solicitePeso()
let imc = calculeImc(peso, altura)

if (imc < 18.5) {
    console.log("Abaixo do peso")
}else if (imc < 24.9) {
    console.log("Peso normal")
}else if (imc < 29.9) {
    console.log("Sobrepeso")
}else if (imc >= 30) {
    console.log("Obesidade")
}



