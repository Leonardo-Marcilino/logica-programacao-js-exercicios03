/*
16. Verificação de Maioridade Internacional
Receba a idade de uma pessoa e determine se ela é maior de idade
considerando duas regiões diferentes (por exemplo, Brasil, onde a
maioridade é 18, e EUA, onde é 21).
Requisito: Use operadores relacionais e o operador ternário para exibir se é
maior de idade em cada região

*/


let idade = 19;

let brasil = idade >= 18 ? "Maior de idade" : "Menor de idade";
let eua = idade >= 21 ? "Maior de idade" : "Menor de idade";

console.log("Idade: " + idade + " anos");
console.log("No Brasil: " + brasil);
console.log("Nos EUA:   " + eua);