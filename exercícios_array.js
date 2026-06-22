//Exercício 1 - Lista de nomes
let alunos = ["Ana", "Miguel", "Henrique", "Gabriel", "Duda"];

console.log(alunos);
console.log(alunos[0]);
console.log(alunos[4]);

//Exercício 2 - Lista de frutas
let frutas = ["Maçã", "Melão", "perâ", "Abacate"];

console.log(frutas[0]);
console.log(frutas[1]);
console.log(frutas[2]);
console.log(frutas[3]);

//Exercício 3 - Acessando posições
let cores = ["Azul", "Verde", "Amarelo", "Preto", "Vermelho"];

console.log(cores[0]);
console.log(cores[2]);
console.log(cores[4]);

//Exercício 4 - Alterando o valor
let produtos = ["Mel", "Pastel", "caldo de cana"];

produtos[1] = "Refrigerante";

console.log(produtos);

//Exercício 5 - Quantidade de elementos
let cidades = ["São Paulo", "Bahia", "Rio de Janeiro", "Goías", "Recife", "Pernambuco"];

console.log("A lista possui " + cidades.lenght + " cidades.");

//Exercício 6 - Adicionando o final
let jogos = ["Minecraft", "Fifa", "Roblox"];

jogos.push("Free Fire");

console.log(jogos);

//Exercício 7 - Aicionando no ínicio
let disciplinas = ["Matemática", "Português", "História"];

disciplinas.unshift("Geografia");

console.log(disciplinas);

//Exercício 8 - Removendo o último item
let produtos2 = ["Pastel", "Suco", "Coxinha", "Refrigerante"];

produtos2.pop();

console.log(produtos2);

//Exercício 9 - Removendo o primeiro item
let alunos7 = ["Ana", "José", "Maurício", "Carlos"];

alunos7.shift();

console.log(alunos7);

//Exercício 10 - Lista atualizada
let produtos3 = ["Pastel", "Suco", "Coxinha", "Refrigerante"];

produtos3.push("Pão de queijo");
produtos3.shift();
produtos3[1] = "Esfiha";

console.log(produtos3);
console.log("Quantidade de produtos" + produtos.length);

//Exercício 11 - Mostrando todos os alunos
let alunos1 = ["Ana", "Bruno", "Carlos", "Duda", "Eduardo"];

for (let i = 0; i < alunos1.length; i = i + 1) {
    console.log(alunos1[i]);
}

//Exercício 12 - Lista numerada
let filmes = ["Vingadores", "Avatar", "Titanic", "Batman", "Shrek"];

for (let i = 0; i < filmes.length; i = i + 1) {
    console.log((i + 1) + " - " + filmes[i]);
}

//Exercício 13 - Produtos da cantina
let produtos4 = ["Pastel", "Suco", "Coxinha", "Chocolate", "Pão de Queijo"];

for (let i = 0; i < produtos4.length; i = i + 1) {
    console.log("Produto " + (i + 1) + ": " + produtos[i]);
}

//Exercício 14 - Notas dos alunos
let notas = [8, 7, 10, 6, 9];

for (let i = 0; i < notas.length; i = i + 1) {
    console.log(notas[i]);
}

//Exercício 15 - Verificando presença
let alunos3 = ["Ana", "Bruno", "Carlos", "Duda", "Eduardo"];

for (let i = 0; i < alunos3.length; i = i + 1) {
    console.log(alunos3[i] + " está presente.");
}

//Exercício 16 - Soma dos números
let numeros1 = [5, 10, 15, 20, 25];
let soma1 = 0;

for (let i = 0; i < numeros1.length; i = i + 1) {
    soma1 = soma1 + numeros1[i];
}

console.log("A soma é: " + soma1);

//Exercício 17 - Média de notas
let notas9 = [8, 7, 9, 6];
let soma = 0;

for (let i = 0; i < notas9.length; i = i + 1) {
    soma = soma + notas[i];
}

let media = soma / notas9.length;

console.log("A média é: " + media);

//Exercício 18 - Maior Número
let numeros2 = [12, 45, 7, 89, 34, 21];
let maior = numeros2[0];

for (let i = 1; i < numeros2.length; i = i + 1) {
    if (numeros2[i] > maior) {
        maior = numeros2[i];
    }
}

console.log("O maior número é: " + maior);

//Exercício 19 - Menor número
let numeros3 = [12, 45, 7, 89, 34, 21];
let menor = numeros3[0];

for (let i = 1; i < numeros3.length; i = i + 1) {
    if (numeros3[i] < menor) {
        menor = numeros3[i];
    }
}

console.log("O menor número é: " + menor);

//Exercício 20 - Quantidade de números pares
let numeros4 = [2, 5, 8, 11, 14, 17, 20, 22];
let pares = 0;

for (let i = 0; i < numeros4.length; i = i + 1) {
    if (numeros4[i] % 2 === 0) {
        pares = pares + 1;
    }
}

console.log("Quantidade de pares: " + pares);

//Exercício 21 - Aprovados e Reprovados
let notas3 = [8, 5, 7, 4, 10, 6];

for (let i = 0; i < notas.length; i = i + 1) {
    if (notas3[i] >= 6) {
        console.log("Aprovado");
    } else {
        console.log("Reprovado");
    }
}

//Exercício 22 - Procurando um Produto
let produtos5 = ["Pastel", "Suco", "Coxinha", "Chocolate"];
let produto = "Coxinha";
let achou = false;

for (let i = 0; i < produtos5.length; i = i + 1) {
    if (produtos5[i] === produto) {
        achou = true;
    }
}

if (achou) {
    console.log("Produto encontrado!");
} else {
    console.log("Produto não encontrado.");
}

//Exercício 23 - Verificando Nota Baixa
let notas5 = [8, 7, 5, 9, 10];
let temNotaBaixa = false;

for (let i = 0; i < notas5.length; i = i + 1) {
    if (notas5[i] < 6) {
        temNotaBaixa = true;
    }
}

if (temNotaBaixa) {
    console.log("Existe nota abaixo da média.");
} else {
    console.log("Todas as notas estão acima da média.");
}

//Exercício 24 - Contand notas acíma da média
let notas6 = [8, 7, 5, 9, 10, 6];
let contador = 0;

for (let i = 0; i < notas.length; i = i + 1) {
    if (notas6[i] >= 7) {
        contador = contador + 1;
    }
}

console.log("Quantidade: " + contador);

//Exercício 25 - Lista de tarefas
let tarefas = [
    "Estudar JavaScript",
    "Fazer exercícios",
    "Ler apostila",
    "Revisar conteúdo",
    "Enviar atividade"
];

for (let i = 0; i < tarefas.length; i++) {
    console.log(tarefas[i]);
}

tarefas.push("Assistir aula");

console.log("Lista atualizada:");

for (let i = 0; i < tarefas.length; i++) {
    console.log(tarefas[i]);
}



