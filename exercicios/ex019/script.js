/*

19. Cálculo de Média de Notas
Receba três notas e calcule a média final. Exiba se o aluno foi aprovado ou
reprovado considerando a média mínima 6.
Requisito: Use operadores aritméticos e o operador ternário para o
resultado.

*/

let nota1 = 7;
let nota2 = 5;
let nota3 = 8;

let media = (nota1 + nota2 + nota3) / 3;

let resultado = media >= 6 ? "Aprovado ✅" : "Reprovado ❌";

console.log("Nota 1: " + nota1);
console.log("Nota 2: " + nota2);
console.log("Nota 3: " + nota3);
console.log("Média: " + media.toFixed(2));
console.log("Resultado: " + resultado);