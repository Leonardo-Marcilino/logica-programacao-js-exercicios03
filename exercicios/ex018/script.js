/*

18. Verificação de Letras Minúsculas ou Maiúsculas
Receba uma letra e determine se é minúscula ou maiúscula.
Requisito: Use um método para conversão e o operador ternário para exibir
o tipo de letra.


*/

let letra = "A";

let resultado = letra === letra.toUpperCase() ? "Maiúscula" : "Minúscula";

console.log("Letra: " + letra);
console.log("Tipo: " + resultado); 