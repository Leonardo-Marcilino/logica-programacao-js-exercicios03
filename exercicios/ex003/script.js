/* 
3. Comparação de Dois Números

Receba dois números e verifique se são iguais.
Requisito: Use operadores relacionais e o operador ternário para retornar
"São iguais" ou "Não são iguais" .

*/

function soliciteNumero(){
    let numero = Number(prompt("Informe um número:"))
    while(isNaN(numero)){
        alert("Dado incorreto")
        numero = Number(prompt("Informe um numero valido!"))
    }

    return numero
}
    
let numero1 = soliciteNumero();
let numero2 = soliciteNumero();

console.logo(numero1 === numero2 ? "São iguais" : "Não são iguais")