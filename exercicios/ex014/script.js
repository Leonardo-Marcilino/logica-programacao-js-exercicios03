/*

14. Condições Climáticas
Receba a temperatura em graus Celsius e determine se o clima está "Frio"
(abaixo de 15°C), "Agradável" (entre 15°C e 25°C) ou "Quente" (acima de
25°C).
Requisito: Use operadores relacionais e o operador ternário para a
classificação.

*/

let temperatura = 20;

let clima = temperatura < 15 ? "Frio" 
          : temperatura <= 25 ? "Agradável" 
          : "Quente";

console.log("Temperatura: " + temperatura + "°C");
console.log("Clima: " + clima);