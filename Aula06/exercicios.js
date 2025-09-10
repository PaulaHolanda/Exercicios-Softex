// let i = 10
// while (i>=0) {
//     console.log(i);
//     i--
// }

// Escreva um código que utilize a estrutura do...while para solicitar
// ao usuário que insira um número. O loop deve continuar pedindo
// ao usuário até que um número negativo seja inserido.



 let numero = Number(prompt("Digite um número:"))
do {
    numero = Number(prompt("Número inválido! Digite um número positivo:"))
    
} while (numero < 0)
console.log("Número válido! Obrigada!")


