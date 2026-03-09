/*
Imagine que você abriu uma loja:
1) Crie o nome de 8 produtos e armazene em uma lista;
2) Crie outra lista para armazenar o preço de cada produto.
3) Crie uma função para mostrar o estoque, mostrando o nome da cada produto e o seu preço.
4) Crie uma função que adiciona um novo produto (e consequentemente um novo preço)
5) Crie uma função que remove um produto da lista recebendo seu índice.
6) EXECUTE AS FUNÇÕES CRIADAS NA SEGUINTE ORDEM:
    - mostra estoque
    - adiciona produto
    - mostra estoque
    - remove um elemento pelo índice
    - mostra estoque
*/
let produtos = ["pro 5 lotus", "joma hexa", "ginka 900", "max500", "max 1000", "max evolution", "pro 5 england", "pro 5 dragon"]
let precos = [700.00,        875.00,      350.00,     275.00,   345.00,        400.00,          750.00,         600.00]
function mostrarprodutos(){
    contador = 0
while(contador < produtos.length){
    console.log(produtos[contador] + "- R$ " + precos[contador])
    contador++
    }
    console.log("---------------------------------")
}
mostrarprodutos()

function addprodutos(nome, valor){
    produtos.push(nome)
    precos.push(valor)
}
addprodutos("pro 5 magma", 750)

mostrarprodutos()

function removeprodutos(nome){
    produtos.splice(nome,1) 
    precos.splice(produtos,1)
}
removeprodutos(2)

mostrarprodutos()