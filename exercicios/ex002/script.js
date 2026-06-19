/*
2. Maioridade
Escreva um programa que recebe a idade de uma pessoa e verifica se ela é
maior de idade (18 anos ou mais).
Requisito: Use um operador relacional e o operador ternário para retornar
"Maior de idade" ou "Menor de idade" .
*/
function solicitaIdade(){ 
    let idade = Number(prompt("Informe a sua idade: "))

    while(isNaN(idade) || idade <= 0){
        alert("Dado incorreto");
        idade = Number(prompt("Informe uma idade válida:"))
    }

    return idade
}


console.log(solicitaIdade() >=  18 ? "Maior de idade" : "Menor de idade" )