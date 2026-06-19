/* 
5. Verificação de Habilitação
Receba a idade de uma pessoa e verifique se ela pode tirar carteira de
habilitação (idade mínima de 18 anos).
Lógica de Programação com JavaScript 2
Requisito: Use um operador relacional e o operador ternário para retornar
"Pode tirar habilitação" ou "Não pode tirar habilitação" .
*/

function soliciteIdade(){
    let idade = Number(prompt("Informe a sua idade:"))

    while(isNaN(idade) || idade <= 0){
        alert("Dado incorreto!")
        idade = Number(prompt("Informe uma idade valida:"))
    }

    return idade
}
idade = soliciteIdade();

console.log(idade >= 18 ? "Pode tirar habilitação" : "Não pode tirar habilitação")