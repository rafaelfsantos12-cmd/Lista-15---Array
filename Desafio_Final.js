let produtos = ["Pastel", "Coxinha", "Suco", "Refrigerante", "Pão de Queijo"];

console.log("Lista de produtos:");

for (let i = 0; i < produtos.length; i = i + 1) {
    console.log(produtos[i]);
}

produtos.push("Chocolate");

produtos.shift();

produtos[2] = "Água";

console.log(" ");

console.log("Lista atualizada:");

for (let i = 0; i < produtos.length; i = i + 1) {
    console.log(produtos[i]);
}

console.log(" ");

console.log("Quantidade final de produtos: " + produtos.length);

let encontrou = false;

for (let i = 0; i < produtos.length; i = i + 1) {
    if (produtos[i] == "Coxinha") {
        encontrou = true;
    }
}

if (encontrou) {
    console.log("Produto encontrado.");
} else {
    console.log("Produto não encontrado.");
}
