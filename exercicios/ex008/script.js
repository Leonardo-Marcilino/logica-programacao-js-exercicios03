/* 8. Nota Final
Receba uma nota e determine se o aluno foi aprovado (nota >= 60) ou
reprovado.
Requisito: Use operadores relacionais e o operador ternário. */

function soliciteNota(){
    let nota = Number(prompt("Informe sua nota:"))

    while(isNaN(nota) || nota < 0 || nota <= 100){
        alert("Dado inválido!")
        nota = Number(prompt("Informe uma nota válida!"))
    }

    return nota
}

let nota = soliciteNota()

console.log(`Você foi ${nota >= 60 ? "APROVADO!" : "REPROVADO"} (Nota final: ${nota})`)