// 1. Função para calcular a média
function calcularMedia(nota1, nota2) {
  return (nota1 + nota2) / 2;
}

// 2. Função para verificar a situação do aluno
function verificarSituacao(media) {
  if (media >= 7) {
    return "Aprovado";
  } else if (media >= 5) {
    return "Recuperação";
  } else {
    return "Reprovado";
  }
}

// 3. Função para calcular a maior nota (Desafio Extra)
function calcularMaiorNota(nota1, nota2) {
  if (nota1 > nota2) {
    return nota1;
  } else {
    return nota2;
  }
}

// 4. Função para exibir os resultados
function mostrarResultado(nome, media, situacao, maiorNota) {
  console.log(`Aluno: ${nome}`);
  console.log(`Média: ${media}`);
  console.log(`Maior Nota: ${maiorNota}`);
  console.log(`Situação: ${situacao}`);
  console.log("-------------------");
}

// --- Execução e Testes ---

// Aluno 1: João
let nome1 = "João";
let n1_1 = 8, n2_1 = 6;
let media1 = calcularMedia(n1_1, n2_1);
let situacao1 = verificarSituacao(media1);
let maior1 = calcularMaiorNota(n1_1, n2_1);
mostrarResultado(nome1, media1, situacao1, maior1);

// Aluno 2: Maria
let nome2 = "Maria";
let n1_2 = 5.5, n2_2 = 6;
let media2 = calcularMedia(n1_2, n2_2);
let situacao2 = verificarSituacao(media2);
let maior2 = calcularMaiorNota(n1_2, n2_2);
mostrarResultado(nome2, media2, situacao2, maior2);

// Aluno 3: Pedro
let nome3 = "Pedro";
let n1_3 = 3, n2_3 = 4;
let media3 = calcularMedia(n1_3, n2_3);
let situacao3 = verificarSituacao(media3);
let maior3 = calcularMaiorNota(n1_3, n2_3);
mostrarResultado(nome3, media3, situacao3, maior3);
