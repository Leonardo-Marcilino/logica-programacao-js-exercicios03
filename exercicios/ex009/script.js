/* 9. Verificação de Tempo
Receba a quantidade de horas (0-23) e determine se é manhã (5-11), tarde
(12-17), noite (18-23) ou madrugada (0-4).
Requisito: Use operadores relacionais e o operador ternário para exibir o
período do dia.
*/


function soliciteHoras() {
    let horas = Number(prompt("Informe a quantidade de horas"))

    while (isNaN(horas) || horas < 0 || horas > 23) {
        alert("Dado incorreto")
        horas = Number(prompt("Informe uma quantidade de horas correta!"))
    }

    return horas
}

let horas = soliciteHoras()

console.log(
    horas >= 0 && horas <= 4 ? "Está de madrugada"
        : horas < 12 ? "Está de manhã"
            : horas < 18 ? "Está de tarde" :"Está de noite" )