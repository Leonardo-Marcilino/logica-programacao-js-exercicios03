/* 
Receba a idade de uma pessoa e determine se ela pode entrar em um show
restrito para maiores de 16 anos.
Requisito: Use operadores relacionais e o operador ternário para retornar
"Pode entrar" ou "Não pode entrar" .
*/

function recebaIdade(){
    
    let idade = Number(prompt("Informe a sua Idade: "))
    while(isNaN(idade)){
        alert('Dado incorreto');
        idade = Number(prompt("Informe novamente a sua idade: "))
    }

    return idade
}

console.log(`${recebaIdade() > 16 ? "Pode Entrar" : "Não pode entrar"}`)