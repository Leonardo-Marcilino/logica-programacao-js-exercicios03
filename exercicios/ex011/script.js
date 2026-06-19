/* 
20. Classificação de Produto por Preço
Receba o preço de um produto e classifique-o como "Barato" (menos de
20), "Médio" (entre 20 e 100) ou "Caro" (acima de 100).
Requisito: Use operadores relacionais e o operador ternário para a
classificação.
*/

let valorCompra = 150;
let codigoDesconto = "DESC10";

 if (codigoDesconto === "DESC10") {
  let desconto = valorCompra * 0.10;
  let valorFinal = valorCompra - desconto;
  console.log("Código válido! Desconto de 10% aplicado.");
  console.log("Valor original: R$" + valorCompra);
  console.log("Desconto: R$" + desconto);
  console.log("Valor final: R$" + valorFinal);
} else {
  console.log("Código inválido. Nenhum desconto aplicado.");
  console.log("Valor final: R$" + valorCompra);
}

