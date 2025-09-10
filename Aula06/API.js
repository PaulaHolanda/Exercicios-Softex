const pessoa = {
    nome: "Paula",
    idade: 50,
    cidade: "Recife"
}
console.log(JSON.stringify (pessoa))


function buscarUsuarios () {
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error('Erro ao buscar usuários:', error));


}