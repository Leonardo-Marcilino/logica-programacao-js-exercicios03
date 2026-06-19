/*

17. Conversão de Temperatura (Celsius/Fahrenheit)
Receba uma temperatura e uma unidade ("C" para Celsius e "F" para
Fahrenheit) e converta a temperatura para a unidade oposta.
Requisito: Use operadores aritméticos e o operador ternário para a
conversão correta.

*/


let temperatura = 100;
let unidade = "C";

let resultado = unidade === "C"
  ? (temperatura * 9/5) + 32
  : (temperatura - 32) * 5/9;

let unidadeResultado = unidade === "C" ? "F" : "C";

console.log("Temperatura original: " + temperatura + "°" + unidade);
console.log("Temperatura convertida: " + resultado + "°" + unidadeResultado);