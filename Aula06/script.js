//1
function Nome (nome) {
console.log(`Meu nome é: ${nome}`)
}
Nome("Paula")

//2
function multiplicar (a, b) {
    return  a * b;
}
let resultado = multiplicar (3, 5)
console.log(resultado)


//3
function calcularAreaRetangulo (largura, altura) {
    return  largura * altura;
}
let result = calcularAreaRetangulo (9, 10)

console.log("A área do retângulo é: " + result)

//4 Maior numero

function maiorNumero(num1, num2) {

    if(num1>num2)
        return num1
    else return num2
}
let resul = maiorNumero (9, 50)

console.log(resul)