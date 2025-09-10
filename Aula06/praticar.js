//Escreva um programa que mostre os números de 10 até 1 em ordem decrescente usando for.

for (let i = 10; i >= 1; i--) {
    console.log(i);
}

//Crie um programa que calcule e mostre o quadrado dos números de 1 até 10
//usando for.

for (let i = 1; i <= 10; i++) {
    let quadrado = i ** 2;
    console.log(`O quadrado de ${i} é: ${quadrado}`);
}

// Faça um programa que mostre os números de 5 em 5, começando em 0 e indo até 50, usando while.
let num = 0;
while (num <= 50) {
    console.log(num);
    num += 5;
}

//Escreva um programa que conte quantos números existem de 100 até 200 e mostre o resultado usando while.
let contador = 0;
let numero = 100;
while (numero <= 200) {
    contador++;
    numero++;
}

console.log(`Existem ${contador} números entre 100 e 200.`);

//Crie um programa que peça para imprimir a frase "Estudando JavaScript" exatamente 7 vezes usando do...while..

i=1;
do {
    console.log("Estudando JavaScript");
    i++;
} while (i <= 7);

// Crie uma função chamada saudacao que apenas mostre no console a mensagem:
// "Olá, seja bem-vindo ao JavaScript!"
// E depois, chame a função.

function saudacao (){
    console.log("Olá, seja bem-vindo ao JavaScript!")
}
saudacao()

// Crie uma função chamada bomDia que receba um nome como parâmetro e mostre
// no console:
// "Bom dia, [nome]!"
// Chame a função passando o seu nome.

function bomDia (nome = "nome") {
    console.log(`Bom dia ${nome}!`)
}
bomDia("Paula")

// Crie uma função chamada dobro que receba um número como parâmetro e retorne
// o dobro desse número.

i = 4
function dobro (i) {
    return i * 2
}
console.log(dobro(i))

//Crie uma função chamada soma que receba dois números como parâmetros e retorne a soma deles. Depois, mostre o resultado no console.
function soma (a, b) {
    return a + b
}   
console.log(soma(3, 5))

//Crie uma função chamada ehPar que receba um número e retorne:
// ● true, se for par
// ● false, se for ímpar
// Teste a função chamando-a com diferentes numeros.

function ehPar (num) {
    if (num % 2 === 0) {
        return true
    } else {
        return false
    }       

}
console.log(ehPar(2))
console.log(ehPar(7))








