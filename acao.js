document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('exercicios');

  if (!container) return;

  const categorias = [
    {
      titulo: 'Exercícios 01',
      exercicios: [
        {
          enunciado: 'Escreva um programa que solicite ao usuário dois números e exiba a soma, subtração, multiplicação e divisão entre eles.',
          fields: [
            { name: 'num1', label: 'Número 1', type: 'number' },
            { name: 'num2', label: 'Número 2', type: 'number' }
          ],
          executar: (values) => {
            const a = Number(values.num1);
            const b = Number(values.num2);
            if (Number.isNaN(a) || Number.isNaN(b)) return 'Informe dois números válidos.';
            const soma = a + b;
            const subtracao = a - b;
            const multiplicacao = a * b;
            const divisao = b !== 0 ? a / b : 'indefinida';
            return `Soma: ${soma}\nSubtração: ${subtracao}\nMultiplicação: ${multiplicacao}\nDivisão: ${divisao}`;
          },
          entender: {
            explicacao: 'Leia dois números, aplique as operações básicas e exiba os resultados.',
            codigo: `<?php\n\n$numero1 = 10;\n$numero2 = 5;\n\necho "Soma: " . ($numero1 + $numero2) . "<br>";\necho "Subtração: " . ($numero1 - $numero2) . "<br>";\necho "Multiplicação: " . ($numero1 * $numero2) . "<br>";\nif ($numero2 != 0) {\n    echo "Divisão: " . ($numero1 / $numero2);\n}\n?>`,
            conceitos: ['Variáveis', 'Operadores aritméticos', 'Condição para divisão'],
            dicas: ['Evite divisão por zero.', 'Use Number em JavaScript para converter valores.']
          }
        },
        {
          enunciado: 'Escreva um programa que calcule a média aritmética de dois números.',
          fields: [{ name: 'num1', label: 'Número 1', type: 'number' }, { name: 'num2', label: 'Número 2', type: 'number' }],
          executar: (values) => {
            const a = Number(values.num1);
            const b = Number(values.num2);
            if (Number.isNaN(a) || Number.isNaN(b)) return 'Informe dois números válidos.';
            return `Média: ${(a + b) / 2}`;
          },
          entender: {
            explicacao: 'Some os dois números e divida por dois.',
            codigo: `<?php\n\n$numero1 = 8;\n$numero2 = 6;\n\n$media = ($numero1 + $numero2) / 2;\necho "Média: " . $media;\n?>`,
            conceitos: ['Variáveis', 'Média aritmética'],
            dicas: ['A média é a soma dividida pela quantidade de valores.']
          }
        },
        {
          enunciado: 'Crie um programa que calcule e exiba a média aritmética de três notas informadas pelo usuário.',
          fields: [{ name: 'n1', label: 'Nota 1', type: 'number' }, { name: 'n2', label: 'Nota 2', type: 'number' }, { name: 'n3', label: 'Nota 3', type: 'number' }],
          executar: (values) => {
            const notas = [Number(values.n1), Number(values.n2), Number(values.n3)].filter((n) => !Number.isNaN(n));
            if (notas.length < 3) return 'Informe três notas válidas.';
            return `Média: ${(notas[0] + notas[1] + notas[2]) / 3}`;
          },
          entender: {
            explicacao: 'Some as três notas e divida por três.',
            codigo: `<?php\n\n$nota1 = 7;\n$nota2 = 8;\n$nota3 = 9;\n\n$media = ($nota1 + $nota2 + $nota3) / 3;\necho "Média: " . $media;\n?>`,
            conceitos: ['Variáveis', 'Média de 3 notas'],
            dicas: ['Considere a quantidade de notas antes de dividir.']
          }
        },
        {
          enunciado: 'Escreva um programa que calcule o IMC de um indivíduo utilizando a fórmula IMC = peso / altura².',
          fields: [{ name: 'peso', label: 'Peso (kg)', type: 'number' }, { name: 'altura', label: 'Altura (m)', type: 'number' }],
          executar: (values) => {
            const peso = Number(values.peso);
            const altura = Number(values.altura);
            if (Number.isNaN(peso) || Number.isNaN(altura) || altura <= 0) return 'Informe peso e altura válidos.';
            return `IMC: ${(peso / (altura * altura)).toFixed(2)}`;
          },
          entender: {
            explicacao: 'Eleve a altura ao quadrado e divida o peso por esse valor.',
            codigo: `<?php\n\n$peso = 70;\n$altura = 1.75;\n\n$imc = $peso / ($altura * $altura);\necho "IMC: " . number_format($imc, 2, '.', '');\n?>`,
            conceitos: ['Operadores', 'Potenciação'],
            dicas: ['Altura deve ser maior que zero.']
          }
        },
        {
          enunciado: 'Crie um programa que calcule e exiba o perímetro de um círculo solicitando o raio ao usuário.',
          fields: [{ name: 'raio', label: 'Raio', type: 'number' }],
          executar: (values) => {
            const raio = Number(values.raio);
            if (Number.isNaN(raio) || raio <= 0) return 'Informe um raio válido.';
            return `Perímetro: ${(2 * Math.PI * raio).toFixed(2)}`;
          },
          entender: {
            explicacao: 'Use a fórmula do perímetro do círculo: 2πr.',
            codigo: `<?php\n\n$raio = 4;\n$pi = 3.14159;\n\n$perimetro = 2 * $pi * $raio;\necho "Perímetro: " . $perimetro;\n?>`,
            conceitos: ['Constantes', 'Fórmula geométrica'],
            dicas: ['O raio deve ser positivo.']
          }
        },
        {
          enunciado: 'Escreva um programa que calcule a área de um círculo utilizando a fórmula A = πr².',
          fields: [{ name: 'raio', label: 'Raio', type: 'number' }],
          executar: (values) => {
            const raio = Number(values.raio);
            if (Number.isNaN(raio) || raio <= 0) return 'Informe um raio válido.';
            return `Área: ${(Math.PI * raio * raio).toFixed(2)}`;
          },
          entender: {
            explicacao: 'Eleve o raio ao quadrado e multiplique por π.',
            codigo: `<?php\n\n$raio = 4;\n$pi = 3.14159;\n\n$area = $pi * $raio * $raio;\necho "Área: " . $area;\n?>`,
            conceitos: ['Potenciação', 'Constante π'],
            dicas: ['Use o raio ao quadrado.']
          }
        },
        {
          enunciado: 'Escreva um programa que resolva uma equação do segundo grau utilizando as fórmulas de Bhaskara.',
          fields: [{ name: 'a', label: 'Coeficiente a', type: 'number' }, { name: 'b', label: 'Coeficiente b', type: 'number' }, { name: 'c', label: 'Coeficiente c', type: 'number' }],
          executar: (values) => {
            const a = Number(values.a);
            const b = Number(values.b);
            const c = Number(values.c);
            const delta = b * b - 4 * a * c;
            if (a === 0) return 'O coeficiente a deve ser diferente de zero.';
            if (delta < 0) return 'Não há raízes reais.';
            const x1 = (-b + Math.sqrt(delta)) / (2 * a);
            const x2 = (-b - Math.sqrt(delta)) / (2 * a);
            return `Delta: ${delta}\nRaiz 1: ${x1.toFixed(2)}\nRaiz 2: ${x2.toFixed(2)}`;
          },
          entender: {
            explicacao: 'Calcule o discriminante e aplique a fórmula de Bhaskara.',
            codigo: `<?php\n\n$a = 1;\n$b = -3;\n$c = 2;\n$delta = ($b * $b) - (4 * $a * $c);\n\nif ($delta >= 0) {\n    $x1 = (-$b + sqrt($delta)) / (2 * $a);\n    $x2 = (-$b - sqrt($delta)) / (2 * $a);\n    echo "Raiz 1: $x1";\n    echo "<br>Raiz 2: $x2";\n}\n?>`,
            conceitos: ['Bhaskara', 'Delta', 'Condição'],
            dicas: ['Delta não pode ser negativo para raízes reais.']
          }
        },
        {
          enunciado: 'Calcule o perímetro e a área de um retângulo.',
          fields: [{ name: 'base', label: 'Base', type: 'number' }, { name: 'altura', label: 'Altura', type: 'number' }],
          executar: (values) => {
            const base = Number(values.base);
            const altura = Number(values.altura);
            if (Number.isNaN(base) || Number.isNaN(altura) || base <= 0 || altura <= 0) return 'Informe valores válidos.';
            return `Perímetro: ${(2 * (base + altura)).toFixed(2)}\nÁrea: ${(base * altura).toFixed(2)}`;
          },
          entender: {
            explicacao: 'Use as fórmulas de perímetro e área do retângulo.',
            codigo: `<?php\n\n$base = 5;\n$altura = 3;\n\n$perimetro = 2 * ($base + $altura);\n$area = $base * $altura;\n\necho "Perímetro: $perimetro";\necho "<br>Área: $area";\n?>`,
            conceitos: ['Fórmula geométrica', 'Variáveis'],
            dicas: ['Base e altura devem ser positivos.']
          }
        },
        {
          enunciado: 'Calcule o perímetro e a área de um triângulo.',
          fields: [{ name: 'base', label: 'Base', type: 'number' }, { name: 'altura', label: 'Altura', type: 'number' }, { name: 'lado2', label: 'Lado 2', type: 'number' }, { name: 'lado3', label: 'Lado 3', type: 'number' }],
          executar: (values) => {
            const base = Number(values.base);
            const altura = Number(values.altura);
            const lado2 = Number(values.lado2);
            const lado3 = Number(values.lado3);
            if (Number.isNaN(base) || Number.isNaN(altura) || Number.isNaN(lado2) || Number.isNaN(lado3) || base <= 0 || altura <= 0 || lado2 <= 0 || lado3 <= 0) return 'Informe valores válidos.';
            const perimetro = base + lado2 + lado3;
            const area = (base * altura) / 2;
            return `Perímetro: ${perimetro.toFixed(2)}\nÁrea: ${area.toFixed(2)}`;
          },
          entender: {
            explicacao: 'Some os lados para obter o perímetro e use a fórmula da área do triângulo.',
            codigo: `<?php\n\n$base = 6;\n$altura = 4;\n$lado2 = 5;\n$lado3 = 5;\n\n$perimetro = $base + $lado2 + $lado3;\n$area = ($base * $altura) / 2;\n\necho "Perímetro: $perimetro";\necho "<br>Área: $area";\n?>`,
            conceitos: ['Fórmula geométrica', 'Variáveis'],
            dicas: ['A área usa base e altura.']
          }
        }
      ]
    },
    {
      titulo: 'Exercícios 02',
      exercicios: [
        {
          enunciado: 'Leia duas palavras e concatene as duas.',
          fields: [{ name: 'palavra1', label: 'Palavra 1', type: 'text' }, { name: 'palavra2', label: 'Palavra 2', type: 'text' }],
          executar: (values) => `Concatenação: ${values.palavra1}${values.palavra2}`,
          entender: {
            explicacao: 'Junte os textos em uma única string.',
            codigo: `<?php\n\n$palavra1 = "PHP";\n$palavra2 = "Brasil";\n\necho $palavra1 . $palavra2;\n?>`,
            conceitos: ['Strings', 'Concatenação'],
            dicas: ['Use o operador de concatenação.']
          }
        },
        {
          enunciado: 'Exiba cada letra de uma palavra separadamente.',
          fields: [{ name: 'palavra', label: 'Palavra', type: 'text' }],
          executar: (values) => {
            const palavra = values.palavra;
            return palavra.split('').join(' ');
          },
          entender: {
            explicacao: 'Quebre a palavra em caracteres e mostre um por vez.',
            codigo: `<?php\n\n$palavra = "PHP";\nfor ($i = 0; $i < strlen($palavra); $i++) {\n    echo $palavra[$i] . " ";\n}\n?>`,
            conceitos: ['Strings', 'Loop'],
            dicas: ['Use um laço para percorrer cada posição.']
          }
        },
        {
          enunciado: 'Substitua todas as letras "a" por "e".',
          fields: [{ name: 'texto', label: 'Texto', type: 'text' }],
          executar: (values) => values.texto.replace(/a/gi, 'e'),
          entender: {
            explicacao: 'Troque todas as ocorrências de a por e.',
            codigo: `<?php\n\n$texto = "banana";\n$texto = str_replace("a", "e", $texto);\necho $texto;\n?>`,
            conceitos: ['Strings', 'Substituição'],
            dicas: ['Considere letras maiúsculas e minúsculas.']
          }
        },
        {
          enunciado: 'Verifique se um nome começa com a letra A.',
          fields: [{ name: 'nome', label: 'Nome', type: 'text' }],
          executar: (values) => values.nome.trim().toLowerCase().startsWith('a') ? 'Sim' : 'Não',
          entender: {
            explicacao: 'Compare a primeira letra do nome com a letra A.',
            codigo: `<?php\n\n$nome = "Ana";\nif (strtolower(substr($nome, 0, 1)) === "a") {\n    echo "Sim";\n} else {\n    echo "Não";\n}\n?>`,
            conceitos: ['Strings', 'If'],
            dicas: ['Ignore espaços extras.']
          }
        },
        {
          enunciado: 'Verifique se uma palavra é um palíndromo.',
          fields: [{ name: 'palavra', label: 'Palavra', type: 'text' }],
          executar: (values) => {
            const palavra = values.palavra.trim().toLowerCase();
            return palavra === palavra.split('').reverse().join('') ? 'É um palíndromo.' : 'Não é um palíndromo.';
          },
          entender: {
            explicacao: 'Compare a palavra com seu inverso.',
            codigo: `<?php\n\n$palavra = "arara";\n$invertida = strrev($palavra);\nif ($palavra === $invertida) {\n    echo "É um palíndromo";\n} else {\n    echo "Não é um palíndromo";\n}\n?>`,
            conceitos: ['Strings', 'Invertão'],
            dicas: ['Considere letras em minúsculas.']
          }
        },
        {
          enunciado: 'Verifique se duas palavras são anagramas.',
          fields: [{ name: 'palavra1', label: 'Palavra 1', type: 'text' }, { name: 'palavra2', label: 'Palavra 2', type: 'text' }],
          executar: (values) => {
            const a = values.palavra1.replace(/\s/g, '').toLowerCase().split('').sort().join('');
            const b = values.palavra2.replace(/\s/g, '').toLowerCase().split('').sort().join('');
            return a === b ? 'São anagramas.' : 'Não são anagramas.';
          },
          entender: {
            explicacao: 'Compare as letras ordenadas das palavras.',
            codigo: `<?php\n\n$palavra1 = "listen";\n$palavra2 = "silent";\n\n$ordem1 = str_split($palavra1);\nsort($ordem1);\n$ordem2 = str_split($palavra2);\nsort($ordem2);\n\necho $ordem1 === $ordem2 ? "São anagramas" : "Não são anagramas";\n?>`,
            conceitos: ['Strings', 'Arrays', 'Ordenação'],
            dicas: ['Ignore espaços e compare as letras em ordem.']
          }
        },
        {
          enunciado: 'Exiba apenas o primeiro nome.',
          fields: [{ name: 'nomeCompleto', label: 'Nome completo', type: 'text' }],
          executar: (values) => values.nomeCompleto.trim().split(/\s+/)[0] || 'Nenhum nome informado',
          entender: {
            explicacao: 'Separe o nome pelos espaços e pegue o primeiro elemento.',
            codigo: `<?php\n\n$nomeCompleto = "Maria da Silva";\n$partes = explode(" ", $nomeCompleto);\necho $partes[0];\n?>`,
            conceitos: ['Strings', 'Arrays'],
            dicas: ['Considere nomes compostos.']
          }
        },
        {
          enunciado: 'Conte a quantidade de espaços de uma frase.',
          fields: [{ name: 'frase', label: 'Frase', type: 'text' }],
          executar: (values) => (values.frase.match(/ /g) || []).length,
          entender: {
            explicacao: 'Conte quantas ocorrências de espaço existem na frase.',
            codigo: `<?php\n\n$frase = "PHP é incrível";\n$quantidade = substr_count($frase, " ");\necho $quantidade;\n?>`,
            conceitos: ['Strings', 'Contagem'],
            dicas: ['Use contagem de caracteres.']
          }
        },
        {
          enunciado: 'Conte a quantidade de vogais de uma palavra.',
          fields: [{ name: 'palavra', label: 'Palavra', type: 'text' }],
          executar: (values) => (values.palavra.toLowerCase().match(/[aeiou]/g) || []).length,
          entender: {
            explicacao: 'Percorra as letras e conte as vogais.',
            codigo: `<?php\n\n$palavra = "programacao";\n$vogais = 0;\nfor ($i = 0; $i < strlen($palavra); $i++) {\n    if (str_contains("aeiou", $palavra[$i])) {\n        $vogais++;\n    }\n}\necho $vogais;\n?>`,
            conceitos: ['Strings', 'Loop', 'If'],
            dicas: ['Considere letras maiúsculas e minúsculas.']
          }
        },
        {
          enunciado: 'Exiba primeiro o sobrenome.',
          fields: [{ name: 'nomeCompleto', label: 'Nome completo', type: 'text' }],
          executar: (values) => {
            const partes = values.nomeCompleto.trim().split(/\s+/);
            return partes.length > 1 ? partes[partes.length - 1] : 'Sem sobrenome';
          },
          entender: {
            explicacao: 'Separe os nomes e mostre o último componente.',
            codigo: `<?php\n\n$nomeCompleto = "Ana Maria Silva";\n$partes = explode(" ", $nomeCompleto);\necho $partes[count($partes) - 1];\n?>`,
            conceitos: ['Strings', 'Arrays'],
            dicas: ['O sobrenome costuma ser a última palavra.']
          }
        },
        {
          enunciado: 'Verifique se uma pessoa é maior de idade.',
          fields: [{ name: 'idade', label: 'Idade', type: 'number' }],
          executar: (values) => Number(values.idade) >= 18 ? 'Maior de idade' : 'Menor de idade',
          entender: {
            explicacao: 'Compare a idade com 18.',
            codigo: `<?php\n\n$idade = 20;\nif ($idade >= 18) {\n    echo "Maior de idade";\n} else {\n    echo "Menor de idade";\n}\n?>`,
            conceitos: ['If', 'Comparação'],
            dicas: ['A idade mínima para maioridade é 18.']
          }
        },
        {
          enunciado: 'Informe o maior entre dois números.',
          fields: [{ name: 'num1', label: 'Número 1', type: 'number' }, { name: 'num2', label: 'Número 2', type: 'number' }],
          executar: (values) => Number(values.num1) > Number(values.num2) ? Number(values.num1) : Number(values.num2),
          entender: {
            explicacao: 'Compare os dois valores e escolha o maior.',
            codigo: `<?php\n\n$a = 10;\n$b = 20;\necho max($a, $b);\n?>`,
            conceitos: ['Comparação', 'Função max'],
            dicas: ['Considere igualdade entre os valores.']
          }
        },
        {
          enunciado: 'Informe o maior entre três números.',
          fields: [{ name: 'num1', label: 'Número 1', type: 'number' }, { name: 'num2', label: 'Número 2', type: 'number' }, { name: 'num3', label: 'Número 3', type: 'number' }],
          executar: (values) => Math.max(Number(values.num1), Number(values.num2), Number(values.num3)),
          entender: {
            explicacao: 'Compare os três valores e escolha o maior.',
            codigo: `<?php\n\n$a = 9;\n$b = 15;\n$c = 12;\necho max($a, $b, $c);\n?>`,
            conceitos: ['Comparação', 'Função max'],
            dicas: ['Use a função max para simplificar.']
          }
        },
        {
          enunciado: 'Informe se um número é par ou ímpar.',
          fields: [{ name: 'numero', label: 'Número', type: 'number' }],
          executar: (values) => Number(values.numero) % 2 === 0 ? 'Par' : 'Ímpar',
          entender: {
            explicacao: 'Cheque o resto da divisão por dois.',
            codigo: `<?php\n\n$numero = 7;\nif ($numero % 2 === 0) {\n    echo "Par";\n} else {\n    echo "Ímpar";\n}\n?>`,
            conceitos: ['Operadores', 'If'],
            dicas: ['Resto zero indica par.']
          }
        },
        {
          enunciado: 'Informe se um número é positivo, negativo ou zero.',
          fields: [{ name: 'numero', label: 'Número', type: 'number' }],
          executar: (values) => Number(values.numero) > 0 ? 'Positivo' : Number(values.numero) < 0 ? 'Negativo' : 'Zero',
          entender: {
            explicacao: 'Compare a entrada com zero.',
            codigo: `<?php\n\n$numero = -3;\nif ($numero > 0) {\n    echo "Positivo";\n} elseif ($numero < 0) {\n    echo "Negativo";\n} else {\n    echo "Zero";\n}\n?>`,
            conceitos: ['If/Else', 'Comparação'],
            dicas: ['Use elseif para os casos restantes.']
          }
        }
      ]
    },
    {
      titulo: 'Exercícios 03',
      exercicios: [
        {
          enunciado: 'Faça um programa que leia as notas de duas provas e informe se o aluno foi aprovado ou reprovado em cada prova.',
          fields: [{ name: 'p1', label: 'Nota prova 1', type: 'number' }, { name: 'p2', label: 'Nota prova 2', type: 'number' }],
          executar: (values) => {
            const p1 = Number(values.p1);
            const p2 = Number(values.p2);
            return `Prova 1: ${p1 >= 6 ? 'Aprovado' : 'Reprovado'}\nProva 2: ${p2 >= 6 ? 'Aprovado' : 'Reprovado'}`;
          },
          entender: { explicacao: 'Compare cada nota com a média mínima.', codigo: `<?php\n\n$prova1 = 7;\n$prova2 = 5;\necho $prova1 >= 6 ? "Prova 1: Aprovado" : "Prova 1: Reprovado";\necho "<br>";\necho $prova2 >= 6 ? "Prova 2: Aprovado" : "Prova 2: Reprovado";\n?>`, conceitos: ['If ternário', 'Comparação'], dicas: ['A média mínima é 6.'] }
        },
        {
          enunciado: 'Faça um programa que leia as notas de duas provas, calcule a média e informe se o aluno foi aprovado ou reprovado.',
          fields: [{ name: 'p1', label: 'Nota prova 1', type: 'number' }, { name: 'p2', label: 'Nota prova 2', type: 'number' }],
          executar: (values) => {
            const p1 = Number(values.p1);
            const p2 = Number(values.p2);
            const media = (p1 + p2) / 2;
            return `Média: ${media.toFixed(2)}\nSituação: ${media >= 6 ? 'Aprovado' : 'Reprovado'}`;
          },
          entender: { explicacao: 'Some as duas notas e divida por duas.', codigo: `<?php\n\n$nota1 = 7;\n$nota2 = 5;\n$media = ($nota1 + $nota2) / 2;\nif ($media >= 6) {\n    echo "Aprovado";\n} else {\n    echo "Reprovado";\n}\n?>`, conceitos: ['Média', 'If'], dicas: ['A média mínima é 6.'] }
        },
        {
          enunciado: 'Verifique se a soma de três números é divisível por 5.',
          fields: [{ name: 'n1', label: 'Número 1', type: 'number' }, { name: 'n2', label: 'Número 2', type: 'number' }, { name: 'n3', label: 'Número 3', type: 'number' }],
          executar: (values) => {
            const soma = Number(values.n1) + Number(values.n2) + Number(values.n3);
            return soma % 5 === 0 ? 'A soma é divisível por 5.' : 'A soma não é divisível por 5.';
          },
          entender: { explicacao: 'Some os números e teste o resto da divisão por 5.', codigo: `<?php\n\n$a = 2;\n$b = 3;\n$c = 5;\n$soma = $a + $b + $c;\nif ($soma % 5 === 0) {\n    echo "Divisível por 5";\n} else {\n    echo "Não divisível";\n}\n?>`, conceitos: ['Operador %', 'If'], dicas: ['Resto zero significa divisível.'] }
        },
        {
          enunciado: 'Informe se a soma de três números é positiva, negativa ou igual a zero.',
          fields: [{ name: 'n1', label: 'Número 1', type: 'number' }, { name: 'n2', label: 'Número 2', type: 'number' }, { name: 'n3', label: 'Número 3', type: 'number' }],
          executar: (values) => {
            const soma = Number(values.n1) + Number(values.n2) + Number(values.n3);
            return soma > 0 ? 'Positiva' : soma < 0 ? 'Negativa' : 'Igual a zero';
          },
          entender: { explicacao: 'Some os números e compare o resultado com zero.', codigo: `<?php\n\n$a = 1;\n$b = 2;\n$c = -3;\n$soma = $a + $b + $c;\nif ($soma > 0) {\n    echo "Positiva";\n} elseif ($soma < 0) {\n    echo "Negativa";\n} else {\n    echo "Igual a zero";\n}\n?>`, conceitos: ['If/Else', 'Comparação'], dicas: ['Use elseif para os demais casos.'] }
        },
        {
          enunciado: 'Informe qual é o maior e o menor entre três números.',
          fields: [{ name: 'n1', label: 'Número 1', type: 'number' }, { name: 'n2', label: 'Número 2', type: 'number' }, { name: 'n3', label: 'Número 3', type: 'number' }],
          executar: (values) => {
            const nums = [Number(values.n1), Number(values.n2), Number(values.n3)];
            return `Maior: ${Math.max(...nums)}\nMenor: ${Math.min(...nums)}`;
          },
          entender: { explicacao: 'Compare os três valores com funções de máximo e mínimo.', codigo: `<?php\n\n$a = 5;\n$b = 2;\n$c = 9;\necho "Maior: " . max($a, $b, $c);\necho "<br>Menor: " . min($a, $b, $c);\n?>`, conceitos: ['Funções max/min'], dicas: ['Use max e min para simplificar.'] }
        },
        {
          enunciado: 'Verifique se alguma pessoa é maior de idade, se todas são maiores ou se todas são menores.',
          fields: [{ name: 'idade1', label: 'Idade 1', type: 'number' }, { name: 'idade2', label: 'Idade 2', type: 'number' }, { name: 'idade3', label: 'Idade 3', type: 'number' }],
          executar: (values) => {
            const idades = [Number(values.idade1), Number(values.idade2), Number(values.idade3)];
            const maiores = idades.filter((idade) => idade >= 18).length;
            if (maiores === 0) return 'Todas são menores.';
            if (maiores === idades.length) return 'Todas são maiores.';
            return 'Alguma pessoa é maior de idade.';
          },
          entender: { explicacao: 'Conte quantas idades são maiores ou iguais a 18.', codigo: `<?php\n\n$idades = [20, 15, 17];\n$maiores = 0;\nforeach ($idades as $idade) {\n    if ($idade >= 18) {\n        $maiores++;\n    }\n}\nif ($maiores === 0) {\n    echo "Todas são menores";\n} elseif ($maiores === count($idades)) {\n    echo "Todas são maiores";\n} else {\n    echo "Alguma pessoa é maior de idade";\n}\n?>`, conceitos: ['Arrays', 'Loop', 'If'], dicas: ['Conte quantas idades satisfazem a condição.'] }
        },
        {
          enunciado: 'Verifique se três números podem formar um triângulo.',
          fields: [{ name: 'a', label: 'Lado 1', type: 'number' }, { name: 'b', label: 'Lado 2', type: 'number' }, { name: 'c', label: 'Lado 3', type: 'number' }],
          executar: (values) => {
            const a = Number(values.a);
            const b = Number(values.b);
            const c = Number(values.c);
            return a + b > c && a + c > b && b + c > a ? 'Podem formar um triângulo.' : 'Não podem formar um triângulo.';
          },
          entender: { explicacao: 'A soma de dois lados deve ser maior que o terceiro.', codigo: `<?php\n\n$a = 3;\n$b = 4;\n$c = 5;\nif ($a + $b > $c && $a + $c > $b && $b + $c > $a) {\n    echo "Podem formar um triângulo";\n} else {\n    echo "Não podem";\n}\n?>`, conceitos: ['Condição composta'], dicas: ['Teste todas as combinações.'] }
        },
        {
          enunciado: 'Informe se uma pessoa está apta a votar.',
          fields: [{ name: 'idade', label: 'Idade', type: 'number' }],
          executar: (values) => Number(values.idade) >= 16 ? 'Apta a votar' : 'Não apta a votar',
          entender: { explicacao: 'Compare a idade com o limite mínimo.', codigo: `<?php\n\n$idade = 16;\nif ($idade >= 16) {\n    echo "Apta a votar";\n} else {\n    echo "Não apta";\n}\n?>`, conceitos: ['If', 'Comparação'], dicas: ['A regra deve ser adaptada ao contexto.'] }
        },
        {
          enunciado: 'Informe se o voto é obrigatório, facultativo ou não permitido.',
          fields: [{ name: 'idade', label: 'Idade', type: 'number' }],
          executar: (values) => {
            const idade = Number(values.idade);
            if (idade < 16) return 'Não permitido';
            if (idade < 18 || idade >= 70) return 'Facultativo';
            return 'Obrigatório';
          },
          entender: { explicacao: 'Classifique a idade conforme a regra de votação.', codigo: `<?php\n\n$idade = 17;\nif ($idade < 16) {\n    echo "Não permitido";\n} elseif ($idade < 18 || $idade >= 70) {\n    echo "Facultativo";\n} else {\n    echo "Obrigatório";\n}\n?>`, conceitos: ['If/Elseif'], dicas: ['A regra pode variar conforme legislação.'] }
        },
        {
          enunciado: 'Informe se o aluno foi aprovado, reprovado ou ficou em recuperação.',
          fields: [{ name: 'media', label: 'Média', type: 'number' }],
          executar: (values) => {
            const media = Number(values.media);
            return media >= 7 ? 'Aprovado' : media >= 5 ? 'Recuperação' : 'Reprovado';
          },
          entender: { explicacao: 'Classifique a média em três faixas.', codigo: `<?php\n\n$media = 6;\nif ($media >= 7) {\n    echo "Aprovado";\n} elseif ($media >= 5) {\n    echo "Recuperação";\n} else {\n    echo "Reprovado";\n}\n?>`, conceitos: ['If/Elseif'], dicas: ['Defina os limites antes da implementação.'] }
        },
        {
          enunciado: 'Informe se um dia da semana é útil ou fim de semana.',
          fields: [{ name: 'dia', label: 'Dia da semana', type: 'text' }],
          executar: (values) => {
            const dia = values.dia.trim().toLowerCase();
            return ['sábado', 'domingo'].includes(dia) ? 'Fim de semana' : 'Dia útil';
          },
          entender: { explicacao: 'Compare o nome do dia com os finais de semana.', codigo: `<?php\n\n$dia = "sábado";\nif ($dia === "sábado" || $dia === "domingo") {\n    echo "Fim de semana";\n} else {\n    echo "Dia útil";\n}\n?>`, conceitos: ['Strings', 'If'], dicas: ['Use comparação case-insensitive.'] }
        },
        {
          enunciado: 'Calcule o IMC e informe sua classificação.',
          fields: [{ name: 'peso', label: 'Peso (kg)', type: 'number' }, { name: 'altura', label: 'Altura (m)', type: 'number' }],
          executar: (values) => {
            const peso = Number(values.peso);
            const altura = Number(values.altura);
            const imc = peso / (altura * altura);
            let classificacao = 'Desconhecida';
            if (imc < 18.5) classificacao = 'Abaixo do peso';
            else if (imc < 25) classificacao = 'Peso ideal';
            else if (imc < 30) classificacao = 'Sobrepeso';
            else if (imc < 35) classificacao = 'Obesidade grau I';
            else if (imc < 40) classificacao = 'Obesidade grau II';
            else classificacao = 'Obesidade grau III';
            return `IMC: ${imc.toFixed(2)}\nClassificação: ${classificacao}`;
          },
          entender: { explicacao: 'Calcule o IMC e use faixas para classificar.', codigo: `<?php\n\n$peso = 70;\n$altura = 1.75;\n$imc = $peso / ($altura * $altura);\nif ($imc < 18.5) {\n    echo "Abaixo do peso";\n} elseif ($imc < 25) {\n    echo "Peso ideal";\n} else {\n    echo "Sobrepeso";\n}\n?>`, conceitos: ['IMC', 'If/Elseif'], dicas: ['Altura deve ser maior que zero.'] }
        },
        {
          enunciado: 'Verifique se um número é divisível por 3 e por 5 ao mesmo tempo.',
          fields: [{ name: 'numero', label: 'Número', type: 'number' }],
          executar: (values) => Number(values.numero) % 3 === 0 && Number(values.numero) % 5 === 0 ? 'É divisível por 3 e por 5.' : 'Não é divisível por 3 e por 5.',
          entender: { explicacao: 'Teste a divisibilidade por 3 e por 5 com o operador módulo.', codigo: `<?php\n\n$numero = 15;\nif ($numero % 3 === 0 && $numero % 5 === 0) {\n    echo "Divisível por 3 e por 5";\n} else {\n    echo "Não é";\n}\n?>`, conceitos: ['Operador %', '&&'], dicas: ['Use o operador lógico AND.'] }
        },
        {
          enunciado: 'Classifique uma pessoa como criança, adolescente, adulto ou idoso.',
          fields: [{ name: 'idade', label: 'Idade', type: 'number' }],
          executar: (values) => {
            const idade = Number(values.idade);
            if (idade < 13) return 'Criança';
            if (idade < 18) return 'Adolescente';
            if (idade < 60) return 'Adulto';
            return 'Idoso';
          },
          entender: { explicacao: 'Use faixas etárias para classificar a idade.', codigo: `<?php\n\n$idade = 25;\nif ($idade < 13) {\n    echo "Criança";\n} elseif ($idade < 18) {\n    echo "Adolescente";\n} elseif ($idade < 60) {\n    echo "Adulto";\n} else {\n    echo "Idoso";\n}\n?>`, conceitos: ['If/Elseif'], dicas: ['Defina os limites das faixas.'] }
        },
        {
          enunciado: 'Verifique se um número é divisível por outro.',
          fields: [{ name: 'numero', label: 'Número', type: 'number' }, { name: 'divisor', label: 'Divisor', type: 'number' }],
          executar: (values) => Number(values.divisor) !== 0 && Number(values.numero) % Number(values.divisor) === 0 ? 'É divisível.' : 'Não é divisível.',
          entender: { explicacao: 'Teste o resto da divisão.', codigo: `<?php\n\n$numero = 10;\n$divisor = 2;\nif ($divisor != 0 && $numero % $divisor === 0) {\n    echo "É divisível";\n} else {\n    echo "Não é";\n}\n?>`, conceitos: ['Operador %', 'Condição'], dicas: ['Evite divisor zero.'] }
        },
        {
          enunciado: 'Exiba os números de 1 até 10 utilizando um laço.',
          fields: [],
          executar: () => Array.from({ length: 10 }, (_, i) => i + 1).join(', '),
          entender: { explicacao: 'Use um laço para percorrer os números de 1 a 10.', codigo: `<?php\n\nfor ($i = 1; $i <= 10; $i++) {\n    echo $i . " ";\n}\n?>`, conceitos: ['Loop for'], dicas: ['Defina o início, condição e incremento.'] }
        },
        {
          enunciado: 'Exiba todos os números de 1 até 100.',
          fields: [],
          executar: () => Array.from({ length: 100 }, (_, i) => i + 1).join(', '),
          entender: { explicacao: 'Repita a ação para todos os valores até 100.', codigo: `<?php\n\nfor ($i = 1; $i <= 100; $i++) {\n    echo $i . " ";\n}\n?>`, conceitos: ['Loop for'], dicas: ['A condição deve parar em 100.'] }
        },
        {
          enunciado: 'Exiba todos os números pares de 1 até 100.',
          fields: [],
          executar: () => Array.from({ length: 50 }, (_, i) => i * 2 + 2).join(', '),
          entender: { explicacao: 'Liste os números cujos restos da divisão por 2 são zero.', codigo: `<?php\n\nfor ($i = 1; $i <= 100; $i++) {\n    if ($i % 2 === 0) {\n        echo $i . " ";\n    }\n}\n?>`, conceitos: ['Loop', 'If'], dicas: ['Use o operador módulo.'] }
        },
        {
          enunciado: 'Exiba os pares de 1 até 50 e os ímpares de 51 até 100.',
          fields: [],
          executar: () => {
            const pares = Array.from({ length: 25 }, (_, i) => i * 2 + 2).join(', ');
            const impares = Array.from({ length: 50 }, (_, i) => 51 + i * 2).join(', ');
            return `Pares: ${pares}\nÍmpares: ${impares}`;
          },
          entender: { explicacao: 'Use duas faixas de valores e classifique cada um em par ou ímpar.', codigo: `<?php\n\nfor ($i = 1; $i <= 50; $i++) {\n    if ($i % 2 === 0) {\n        echo $i . " ";\n    }\n}\nfor ($i = 51; $i <= 100; $i++) {\n    if ($i % 2 !== 0) {\n        echo $i . " ";\n    }\n}\n?>`, conceitos: ['Loop', 'If'], dicas: ['Defina corretamente os intervalos.'] }
        },
        {
          enunciado: 'Exiba a tabuada de um número.',
          fields: [{ name: 'numero', label: 'Número', type: 'number' }],
          executar: (values) => Array.from({ length: 10 }, (_, i) => `${Number(values.numero)} x ${i + 1} = ${Number(values.numero) * (i + 1)}`).join('<br>'),
          entender: { explicacao: 'Multiplique o número por 1 até 10.', codigo: `<?php\n\n$numero = 7;\nfor ($i = 1; $i <= 10; $i++) {\n    echo "$numero x $i = " . ($numero * $i) . "<br>";\n}\n?>`, conceitos: ['Loop', 'Multiplicação'], dicas: ['Use um laço de repetição.'] }
        }
      ]
    },
    {
      titulo: 'Exercícios 04',
      exercicios: [
        {
          enunciado: 'Some todos os números de 1 até N.',
          fields: [{ name: 'n', label: 'N', type: 'number' }],
          executar: (values) => {
            const n = Number(values.n);
            if (n < 1) return 'Informe N maior que zero.';
            return Array.from({ length: n }, (_, i) => i + 1).reduce((a, b) => a + b, 0);
          },
          entender: { explicacao: 'Acumule a soma de 1 até N.', codigo: `<?php\n\n$n = 5;\n$soma = 0;\nfor ($i = 1; $i <= $n; $i++) {\n    $soma += $i;\n}\necho $soma;\n?>`, conceitos: ['Loop', 'Acumulador'], dicas: ['Inicialize a soma antes do loop.'] }
        },
        {
          enunciado: 'Calcule a soma dos números pares de 1 até 100.',
          fields: [],
          executar: () => Array.from({ length: 50 }, (_, i) => (i + 1) * 2).reduce((a, b) => a + b, 0),
          entender: { explicacao: 'Some apenas os valores pares.', codigo: `<?php\n\n$soma = 0;\nfor ($i = 1; $i <= 100; $i++) {\n    if ($i % 2 === 0) {\n        $soma += $i;\n    }\n}\necho $soma;\n?>`, conceitos: ['Loop', 'If'], dicas: ['Use o operador módulo.'] }
        },
        {
          enunciado: 'Calcule uma potência utilizando laços.',
          fields: [{ name: 'base', label: 'Base', type: 'number' }, { name: 'expoente', label: 'Expoente', type: 'number' }],
          executar: (values) => {
            const base = Number(values.base);
            const expoente = Number(values.expoente);
            let resultado = 1;
            for (let i = 0; i < expoente; i++) resultado *= base;
            return resultado;
          },
          entender: { explicacao: 'Repita a multiplicação pela base o número de vezes do expoente.', codigo: `<?php\n\n$base = 2;\n$expoente = 5;\n$resultado = 1;\nfor ($i = 0; $i < $expoente; $i++) {\n    $resultado *= $base;\n}\necho $resultado;\n?>`, conceitos: ['Loop', 'Multiplicação'], dicas: ['O expoente zero retorna 1.'] }
        },
        {
          enunciado: 'Verifique se um número é primo.',
          fields: [{ name: 'numero', label: 'Número', type: 'number' }],
          executar: (values) => {
            const n = Number(values.numero);
            if (n < 2) return 'Não é primo.';
            let primo = true;
            for (let i = 2; i <= Math.sqrt(n); i++) if (n % i === 0) primo = false;
            return primo ? 'É primo.' : 'Não é primo.';
          },
          entender: { explicacao: 'Teste se há divisores entre 2 e a raíz do número.', codigo: `<?php\n\n$num = 17;\n$primo = true;\nfor ($i = 2; $i <= sqrt($num); $i++) {\n    if ($num % $i === 0) {\n        $primo = false;\n    }\n}\necho $primo ? "É primo" : "Não é primo";\n?>`, conceitos: ['Loop', 'Divisibilidade'], dicas: ['Números menores que 2 não são primos.'] }
        },
        {
          enunciado: 'Liste todos os números primos menores que N.',
          fields: [{ name: 'n', label: 'N', type: 'number' }],
          executar: (values) => {
            const n = Number(values.n);
            const primes = [];
            for (let i = 2; i < n; i++) {
              let primo = true;
              for (let j = 2; j <= Math.sqrt(i); j++) if (i % j === 0) primo = false;
              if (primo) primes.push(i);
            }
            return primes.join(', ') || 'Nenhum primo encontrado.';
          },
          entender: { explicacao: 'Verifique cada número e adicione os primos a uma lista.', codigo: `<?php\n\n$n = 20;\n$primos = [];\nfor ($i = 2; $i < $n; $i++) {\n    $primo = true;\n    for ($j = 2; $j <= sqrt($i); $j++) {\n        if ($i % $j === 0) {\n            $primo = false;\n        }\n    }\n    if ($primo) {\n        $primos[] = $i;\n    }\n}\nprint_r($primos);\n?>`, conceitos: ['Loop', 'Arrays'], dicas: ['Comece a partir de 2.'] }
        },
        {
          enunciado: 'Exiba os primeiros N números primos.',
          fields: [{ name: 'n', label: 'N', type: 'number' }],
          executar: (values) => {
            const n = Number(values.n);
            const primes = [];
            let candidate = 2;
            while (primes.length < n) {
              let primo = true;
              for (let i = 2; i <= Math.sqrt(candidate); i++) if (candidate % i === 0) primo = false;
              if (primo) primes.push(candidate);
              candidate++;
            }
            return primes.join(', ');
          },
          entender: { explicacao: 'Procure números e adicione até completar a quantidade desejada.', codigo: `<?php\n\n$n = 5;\n$primos = [];\n$candidato = 2;\nwhile (count($primos) < $n) {\n    $primo = true;\n    for ($i = 2; $i <= sqrt($candidato); $i++) {\n        if ($candidato % $i === 0) {\n            $primo = false;\n        }\n    }\n    if ($primo) {\n        $primos[] = $candidato;\n    }\n    $candidato++;\n}\nprint_r($primos);\n?>`, conceitos: ['Loop while', 'Arrays'], dicas: ['Aguarde até alcançar N primos.'] }
        },
        {
          enunciado: 'Exiba todos os números entre A e B.',
          fields: [{ name: 'a', label: 'A', type: 'number' }, { name: 'b', label: 'B', type: 'number' }],
          executar: (values) => {
            const a = Number(values.a);
            const b = Number(values.b);
            const inicio = Math.min(a, b);
            const fim = Math.max(a, b);
            return Array.from({ length: fim - inicio + 1 }, (_, i) => inicio + i).join(', ');
          },
          entender: { explicacao: 'Percorra todos os valores do intervalo entre A e B.', codigo: `<?php\n\n$a = 3;\n$b = 8;\nfor ($i = min($a, $b); $i <= max($a, $b); $i++) {\n    echo $i . " ";\n}\n?>`, conceitos: ['Loop', 'Intervalo'], dicas: ['Considere o menor e o maior valor.'] }
        },
        {
          enunciado: 'Some números positivos até que seja informado um número negativo.',
          fields: [{ name: 'numeros', label: 'Números (separe por vírgula)', type: 'text' }],
          executar: (values) => {
            const nums = values.numeros.split(',').map((n) => Number(n.trim())).filter((n) => !Number.isNaN(n));
            let soma = 0;
            for (const numero of nums) {
              if (numero < 0) break;
              soma += numero;
            }
            return soma;
          },
          entender: { explicacao: 'Leia a sequência e interrompa ao encontrar um valor negativo.', codigo: `<?php\n\n$numeros = [1, 2, 3, -1];\n$soma = 0;\nforeach ($numeros as $numero) {\n    if ($numero < 0) {\n        break;\n    }\n    $soma += $numero;\n}\necho $soma;\n?>`, conceitos: ['Loop', 'Break'], dicas: ['Pare assim que o número negativo aparecer.'] }
        },
        {
          enunciado: 'Exiba a sequência de Fibonacci.',
          fields: [{ name: 'n', label: 'Quantidade de termos', type: 'number' }],
          executar: (values) => {
            const n = Number(values.n);
            const seq = [];
            let a = 0, b = 1;
            for (let i = 0; i < n; i++) {
              seq.push(a);
              [a, b] = [b, a + b];
            }
            return seq.join(', ');
          },
          entender: { explicacao: 'Cada termo é a soma dos dois anteriores.', codigo: `<?php\n\n$n = 8;\n$a = 0;\n$b = 1;\nfor ($i = 0; $i < $n; $i++) {\n    echo $a . " ";\n    $proximo = $a + $b;\n    $a = $b;\n    $b = $proximo;\n}\n?>`, conceitos: ['Loop', 'Sequência'], dicas: ['Os dois primeiros termos são 0 e 1.'] }
        },
        {
          enunciado: 'Calcule a média de vários números até que seja informado zero.',
          fields: [{ name: 'numeros', label: 'Números (separe por vírgula)', type: 'text' }],
          executar: (values) => {
            const nums = values.numeros.split(',').map((n) => Number(n.trim()));
            const validos = nums.filter((n) => n !== 0);
            const soma = validos.reduce((a, b) => a + b, 0);
            return validos.length ? `Média: ${(soma / validos.length).toFixed(2)}` : 'Nenhum número informado.';
          },
          entender: { explicacao: 'Some os valores válidos e divida pela quantidade.', codigo: `<?php\n\n$numeros = [5, 7, 9, 0];\n$soma = 0;\n$quantidade = 0;\nforeach ($numeros as $numero) {\n    if ($numero === 0) {\n        break;\n    }\n    $soma += $numero;\n    $quantidade++;\n}\necho $soma / $quantidade;\n?>`, conceitos: ['Loop', 'Break'], dicas: ['Pare ao receber zero.'] }
        },
        {
          enunciado: 'Conte a quantidade de vogais de uma frase.',
          fields: [{ name: 'frase', label: 'Frase', type: 'text' }],
          executar: (values) => (values.frase.toLowerCase().match(/[aeiou]/g) || []).length,
          entender: { explicacao: 'Percorra a frase e conte as vogais.', codigo: `<?php\n\n$frase = "Aprender PHP";\n$vogais = preg_match_all('/[aeiou]/i', $frase, $matches);\necho $vogais;\n?>`, conceitos: ['Strings', 'Regex'], dicas: ['Use regex para facilitar a contagem.'] }
        },
        {
          enunciado: 'Inverta uma frase.',
          fields: [{ name: 'frase', label: 'Frase', type: 'text' }],
          executar: (values) => values.frase.split('').reverse().join(''),
          entender: { explicacao: 'Inverta a ordem dos caracteres.', codigo: `<?php\n\n$frase = "php";\necho strrev($frase);\n?>`, conceitos: ['Strings', 'Inversão'], dicas: ['Use a função strrev.'] }
        },
        {
          enunciado: 'Verifique se uma frase é um palíndromo.',
          fields: [{ name: 'frase', label: 'Frase', type: 'text' }],
          executar: (values) => {
            const frase = values.frase.trim().toLowerCase().replace(/\s/g, '');
            return frase === frase.split('').reverse().join('') ? 'É um palíndromo.' : 'Não é um palíndromo.';
          },
          entender: { explicacao: 'Remova os espaços e compare a frase com sua versão invertida.', codigo: `<?php\n\n$frase = "anotaram a data da maratona";\n$frase = strtolower(str_replace(" ", "", $frase));\nif ($frase === strrev($frase)) {\n    echo "É um palíndromo";\n} else {\n    echo "Não é";\n}\n?>`, conceitos: ['Strings', 'Palíndromo'], dicas: ['Ignore espaços e letras maiúsculas.'] }
        },
        {
          enunciado: 'Exiba todos os divisores de um número.',
          fields: [{ name: 'numero', label: 'Número', type: 'number' }],
          executar: (values) => {
            const n = Number(values.numero);
            const divisores = [];
            for (let i = 1; i <= n; i++) if (n % i === 0) divisores.push(i);
            return divisores.join(', ');
          },
          entender: { explicacao: 'Teste todos os valores até o número e marque os divisores.', codigo: `<?php\n\n$num = 12;\n$divisores = [];\nfor ($i = 1; $i <= $num; $i++) {\n    if ($num % $i === 0) {\n        $divisores[] = $i;\n    }\n}\nprint_r($divisores);\n?>`, conceitos: ['Loop', 'Divisibilidade'], dicas: ['Use o módulo para verificar divisão exata.'] }
        },
        {
          enunciado: 'Calcule o MMC entre dois números.',
          fields: [{ name: 'a', label: 'Número 1', type: 'number' }, { name: 'b', label: 'Número 2', type: 'number' }],
          executar: (values) => {
            const a = Math.abs(Number(values.a));
            const b = Math.abs(Number(values.b));
            let m = Math.max(a, b);
            while (m % a !== 0 || m % b !== 0) m += Math.max(a, b);
            return m;
          },
          entender: { explicacao: 'Encontre o menor múltiplo comum.', codigo: `<?php\n\n$a = 4;\n$b = 6;\n$m = max($a, $b);\nwhile ($m % $a !== 0 || $m % $b !== 0) {\n    $m += max($a, $b);\n}\necho $m;\n?>`, conceitos: ['Loop', 'Múltiplos'], dicas: ['Comece pelo maior valor.'] }
        },
        {
          enunciado: 'Some todos os elementos de um vetor.',
          fields: [{ name: 'vetor', label: 'Vetor (separe por vírgula)', type: 'text' }],
          executar: (values) => values.vetor.split(',').map((n) => Number(n.trim())).reduce((a, b) => a + b, 0),
          entender: { explicacao: 'Percorra o vetor e some todos os elementos.', codigo: `<?php\n\n$vetor = [1, 2, 3, 4];\n$soma = array_sum($vetor);\necho $soma;\n?>`, conceitos: ['Arrays', 'Soma'], dicas: ['Use uma função pronta ou um loop.'] }
        },
        {
          enunciado: 'Exiba o maior elemento de um vetor.',
          fields: [{ name: 'vetor', label: 'Vetor (separe por vírgula)', type: 'text' }],
          executar: (values) => Math.max(...values.vetor.split(',').map((n) => Number(n.trim()))),
          entender: { explicacao: 'Compare todos os valores e encontre o maior.', codigo: `<?php\n\n$vetor = [3, 8, 1, 6];\necho max($vetor);\n?>`, conceitos: ['Arrays', 'max'], dicas: ['Use max para simplificar.'] }
        },
        {
          enunciado: 'Calcule a média dos elementos de um vetor.',
          fields: [{ name: 'vetor', label: 'Vetor (separe por vírgula)', type: 'text' }],
          executar: (values) => {
            const nums = values.vetor.split(',').map((n) => Number(n.trim()));
            return nums.length ? (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2) : 'Nenhum valor';
          },
          entender: { explicacao: 'Some os valores e divida pela quantidade.', codigo: `<?php\n\n$vetor = [2, 4, 6];\n$media = array_sum($vetor) / count($vetor);\necho $media;\n?>`, conceitos: ['Arrays', 'Média'], dicas: ['Divida pela quantidade de elementos.'] }
        },
        {
          enunciado: 'Some dois vetores.',
          fields: [{ name: 'vetor1', label: 'Vetor 1 (separe por vírgula)', type: 'text' }, { name: 'vetor2', label: 'Vetor 2 (separe por vírgula)', type: 'text' }],
          executar: (values) => {
            const a = values.vetor1.split(',').map((n) => Number(n.trim()));
            const b = values.vetor2.split(',').map((n) => Number(n.trim()));
            return a.map((item, index) => item + (b[index] || 0)).join(', ');
          },
          entender: { explicacao: 'Some os elementos nas mesmas posições.', codigo: `<?php\n\n$vetor1 = [1, 2, 3];\n$vetor2 = [4, 5, 6];\n$resultado = [];\nfor ($i = 0; $i < count($vetor1); $i++) {\n    $resultado[] = $vetor1[$i] + $vetor2[$i];\n}\nprint_r($resultado);\n?>`, conceitos: ['Arrays', 'Loop'], dicas: ['Acompanhe as posições.'] }
        },
        {
          enunciado: 'Verifique se um vetor está em ordem crescente.',
          fields: [{ name: 'vetor', label: 'Vetor (separe por vírgula)', type: 'text' }],
          executar: (values) => {
            const nums = values.vetor.split(',').map((n) => Number(n.trim()));
            const crescente = nums.every((valor, index) => index === 0 || valor >= nums[index - 1]);
            return crescente ? 'Está em ordem crescente.' : 'Não está em ordem crescente.';
          },
          entender: { explicacao: 'Compare cada elemento com o anterior.', codigo: `<?php\n\n$vetor = [1, 4, 7];\n$ordenado = true;\nfor ($i = 1; $i < count($vetor); $i++) {\n    if ($vetor[$i] < $vetor[$i - 1]) {\n        $ordenado = false;\n    }\n}\necho $ordenado ? "Crescente" : "Não crescente";\n?>`, conceitos: ['Arrays', 'Loop'], dicas: ['Cada elemento deve ser maior ou igual ao anterior.'] }
        },
        {
          enunciado: 'Inverta um vetor.',
          fields: [{ name: 'vetor', label: 'Vetor (separe por vírgula)', type: 'text' }],
          executar: (values) => values.vetor.split(',').map((n) => n.trim()).reverse().join(', '),
          entender: { explicacao: 'Troque a ordem dos elementos.', codigo: `<?php\n\n$vetor = [1, 2, 3];\n$vetor = array_reverse($vetor);\nprint_r($vetor);\n?>`, conceitos: ['Arrays', 'Inversão'], dicas: ['Use a função array_reverse.'] }
        },
        {
          enunciado: 'Encontre o segundo maior elemento de um vetor.',
          fields: [{ name: 'vetor', label: 'Vetor (separe por vírgula)', type: 'text' }],
          executar: (values) => {
            const nums = values.vetor.split(',').map((n) => Number(n.trim())).sort((a, b) => a - b);
            return nums.length > 1 ? nums[nums.length - 2] : 'Insuficiente';
          },
          entender: { explicacao: 'Ordene o vetor e pegue o penúltimo valor.', codigo: `<?php\n\n$vetor = [4, 8, 1, 6];\nsort($vetor);\necho $vetor[count($vetor) - 2];\n?>`, conceitos: ['Arrays', 'Ordenação'], dicas: ['Ordene antes de pegar o segundo maior.'] }
        },
        {
          enunciado: 'Conte quantas vezes um número aparece em um vetor.',
          fields: [{ name: 'vetor', label: 'Vetor (separe por vírgula)', type: 'text' }, { name: 'numero', label: 'Número', type: 'number' }],
          executar: (values) => values.vetor.split(',').map((n) => Number(n.trim())).filter((n) => n === Number(values.numero)).length,
          entender: { explicacao: 'Percorra o vetor e conte as ocorrências.', codigo: `<?php\n\n$vetor = [2, 3, 2, 4];\n$numero = 2;\n$quantidade = 0;\nforeach ($vetor as $valor) {\n    if ($valor === $numero) {\n        $quantidade++;\n    }\n}\necho $quantidade;\n?>`, conceitos: ['Arrays', 'Loop'], dicas: ['Conte cada ocorrência equivalente.'] }
        },
        {
          enunciado: 'Multiplique dois vetores elemento por elemento.',
          fields: [{ name: 'vetor1', label: 'Vetor 1 (separe por vírgula)', type: 'text' }, { name: 'vetor2', label: 'Vetor 2 (separe por vírgula)', type: 'text' }],
          executar: (values) => {
            const a = values.vetor1.split(',').map((n) => Number(n.trim()));
            const b = values.vetor2.split(',').map((n) => Number(n.trim()));
            return a.map((item, index) => item * (b[index] || 0)).join(', ');
          },
          entender: { explicacao: 'Multiplique as posições correspondentes.', codigo: `<?php\n\n$vetor1 = [2, 3, 4];\n$vetor2 = [1, 2, 3];\n$resultado = [];\nfor ($i = 0; $i < count($vetor1); $i++) {\n    $resultado[] = $vetor1[$i] * $vetor2[$i];\n}\nprint_r($resultado);\n?>`, conceitos: ['Arrays', 'Loop'], dicas: ['A cada posição, multiplique os elementos.'] }
        },
        {
          enunciado: 'Verifique se todos os elementos de um vetor são pares.',
          fields: [{ name: 'vetor', label: 'Vetor (separe por vírgula)', type: 'text' }],
          executar: (values) => values.vetor.split(',').map((n) => Number(n.trim())).every((n) => n % 2 === 0) ? 'Todos os elementos são pares.' : 'Nem todos os elementos são pares.',
          entender: { explicacao: 'Teste cada elemento e confirme se todos obedecem à regra.', codigo: `<?php\n\n$vetor = [2, 4, 6];\n$par = true;\nforeach ($vetor as $valor) {\n    if ($valor % 2 !== 0) {\n        $par = false;\n    }\n}\necho $par ? "Todos são pares" : "Nem todos";\n?>`, conceitos: ['Arrays', 'Loop'], dicas: ['Use every/foreach para validar todos os valores.'] }
        }
      ]
    },
    {
      titulo: 'Exercícios 05',
      exercicios: [
        {
          enunciado: 'Calcule a soma da diagonal principal de uma matriz.',
          fields: [{ name: 'matriz', label: 'Matriz (linhas separadas por ; e colunas por vírgula)', type: 'text' }],
          executar: (values) => {
            const linhas = values.matriz.split(';').map((linha) => linha.split(',').map((n) => Number(n.trim())));
            return linhas.reduce((soma, linha, index) => soma + linha[index], 0);
          },
          entender: { explicacao: 'Some os elementos em que a linha e a coluna são iguais.', codigo: `<?php\n\n$matriz = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];\n$soma = 0;\nfor ($i = 0; $i < count($matriz); $i++) {\n    $soma += $matriz[$i][$i];\n}\necho $soma;\n?>`, conceitos: ['Matriz', 'Loop'], dicas: ['A diagonal principal usa índices iguais.'] }
        },
        {
          enunciado: 'Gere a matriz transposta.',
          fields: [{ name: 'matriz', label: 'Matriz (linhas separadas por ; e colunas por vírgula)', type: 'text' }],
          executar: (values) => {
            const linhas = values.matriz.split(';').map((linha) => linha.split(',').map((n) => Number(n.trim())));
            return linhas[0].map((_, col) => linhas.map((linha) => linha[col])).join(' | ');
          },
          entender: { explicacao: 'Troque linhas por colunas.', codigo: `<?php\n\n$matriz = [[1, 2], [3, 4]];\n$transposta = [];\nfor ($i = 0; $i < count($matriz[0]); $i++) {\n    for ($j = 0; $j < count($matriz); $j++) {\n        $transposta[$i][$j] = $matriz[$j][$i];\n    }\n}\nprint_r($transposta);\n?>`, conceitos: ['Matriz', 'Loop'], dicas: ['Troque os índices de linha e coluna.'] }
        },
        {
          enunciado: 'Some duas matrizes.',
          fields: [{ name: 'matriz1', label: 'Matriz 1 (linhas separadas por ; e colunas por vírgula)', type: 'text' }, { name: 'matriz2', label: 'Matriz 2 (linhas separadas por ; e colunas por vírgula)', type: 'text' }],
          executar: (values) => {
            const m1 = values.matriz1.split(';').map((linha) => linha.split(',').map((n) => Number(n.trim())));
            const m2 = values.matriz2.split(';').map((linha) => linha.split(',').map((n) => Number(n.trim())));
            return m1.map((linha, i) => linha.map((valor, j) => valor + m2[i][j]).join(', ')).join(' ; ');
          },
          entender: { explicacao: 'Some os elementos de mesma posição.', codigo: `<?php\n\n$matriz1 = [[1, 2], [3, 4]];\n$matriz2 = [[5, 6], [7, 8]];\n$resultado = [];\nfor ($i = 0; $i < count($matriz1); $i++) {\n    for ($j = 0; $j < count($matriz1[$i]); $j++) {\n        $resultado[$i][$j] = $matriz1[$i][$j] + $matriz2[$i][$j];\n    }\n}\nprint_r($resultado);\n?>`, conceitos: ['Matriz', 'Loop'], dicas: ['As matrizes devem ter o mesmo tamanho.'] }
        },
        {
          enunciado: 'Encontre o maior valor de uma matriz.',
          fields: [{ name: 'matriz', label: 'Matriz (linhas separadas por ; e colunas por vírgula)', type: 'text' }],
          executar: (values) => {
            const linhas = values.matriz.split(';').map((linha) => linha.split(',').map((n) => Number(n.trim())));
            return Math.max(...linhas.flat());
          },
          entender: { explicacao: 'Percorra todos os valores e escolha o maior.', codigo: `<?php\n\n$matriz = [[1, 4, 2], [7, 3, 5]];\n$maior = max(...array_merge(...$matriz));\necho $maior;\n?>`, conceitos: ['Matriz', 'Arrays'], dicas: ['Aplaine a matriz para encontrar o maior valor.'] }
        },
        {
          enunciado: 'Calcule a média das posições pares de uma matriz.',
          fields: [{ name: 'matriz', label: 'Matriz (linhas separadas por ; e colunas por vírgula)', type: 'text' }],
          executar: (values) => {
            const linhas = values.matriz.split(';').map((linha) => linha.split(',').map((n) => Number(n.trim())));
            const valores = [];
            linhas.forEach((linha, i) => linha.forEach((valor, j) => { if ((i + j) % 2 === 0) valores.push(valor); }));
            return valores.length ? (valores.reduce((a, b) => a + b, 0) / valores.length).toFixed(2) : 'Nenhum valor';
          },
          entender: { explicacao: 'Some os valores em posições pares e divida pela quantidade.', codigo: `<?php\n\n$matriz = [[1, 2, 3], [4, 5, 6]];\n$valores = [];\nfor ($i = 0; $i < count($matriz); $i++) {\n    for ($j = 0; $j < count($matriz[$i]); $j++) {\n        if (($i + $j) % 2 === 0) {\n            $valores[] = $matriz[$i][$j];\n        }\n    }\n}\necho array_sum($valores) / count($valores);\n?>`, conceitos: ['Matriz', 'Loop'], dicas: ['Use a soma das coordenadas para identificar posições pares.'] }
        },
        {
          enunciado: 'Some todas as linhas e colunas de uma matriz.',
          fields: [{ name: 'matriz', label: 'Matriz (linhas separadas por ; e colunas por vírgula)', type: 'text' }],
          executar: (values) => {
            const linhas = values.matriz.split(';').map((linha) => linha.split(',').map((n) => Number(n.trim())));
            const somaLinhas = linhas.map((linha) => linha.reduce((a, b) => a + b, 0));
            const somaColunas = linhas[0].map((_, col) => linhas.reduce((soma, linha) => soma + linha[col], 0));
            return `Linhas: ${somaLinhas.join(', ')}\nColunas: ${somaColunas.join(', ')}`;
          },
          entender: { explicacao: 'Some cada linha e cada coluna separadamente.', codigo: `<?php\n\n$matriz = [[1, 2, 3], [4, 5, 6]];\nforeach ($matriz as $linha) {\n    echo array_sum($linha) . "<br>";\n}\nfor ($j = 0; $j < count($matriz[0]); $j++) {\n    $soma = 0;\n    for ($i = 0; $i < count($matriz); $i++) {\n        $soma += $matriz[$i][$j];\n    }\n    echo $soma . "<br>";\n}\n?>`, conceitos: ['Matriz', 'Loop'], dicas: ['Use loops aninhados.'] }
        },
        {
          enunciado: 'Calcule o determinante de uma matriz.',
          fields: [{ name: 'matriz', label: 'Matriz 2x2 (linhas separadas por ; e colunas por vírgula)', type: 'text' }],
          executar: (values) => {
            const linhas = values.matriz.split(';').map((linha) => linha.split(',').map((n) => Number(n.trim())));
            if (linhas.length !== 2 || linhas[0].length !== 2 || linhas[1].length !== 2) return 'Informe uma matriz 2x2.';
            return linhas[0][0] * linhas[1][1] - linhas[0][1] * linhas[1][0];
          },
          entender: { explicacao: 'Para uma matriz 2x2, use a regra do determinante.', codigo: `<?php\n\n$matriz = [[3, 8], [4, 6]];\n$determinante = ($matriz[0][0] * $matriz[1][1]) - ($matriz[0][1] * $matriz[1][0]);\necho $determinante;\n?>`, conceitos: ['Matriz', 'Determinante'], dicas: ['A operação é simples para matrizes 2x2.'] }
        },
        {
          enunciado: 'Multiplique duas matrizes verificando se a operação é possível.',
          fields: [{ name: 'matriz1', label: 'Matriz 1 (linhas separadas por ; e colunas por vírgula)', type: 'text' }, { name: 'matriz2', label: 'Matriz 2 (linhas separadas por ; e colunas por vírgula)', type: 'text' }],
          executar: (values) => {
            const a = values.matriz1.split(';').map((linha) => linha.split(',').map((n) => Number(n.trim())));
            const b = values.matriz2.split(';').map((linha) => linha.split(',').map((n) => Number(n.trim())));
            if (!a[0] || !b[0] || a[0].length !== b.length) return 'Multiplicação impossível.';
            return 'Multiplicação possível; a lógica pode ser implementada em PHP.';
          },
          entender: { explicacao: 'A multiplicação de matrizes exige que o número de colunas da primeira seja igual ao número de linhas da segunda.', codigo: `<?php\n\n$matriz1 = [[1, 2], [3, 4]];\n$matriz2 = [[5, 6], [7, 8]];\nif (count($matriz1[0]) === count($matriz2)) {\n    echo "Multiplicação possível";\n} else {\n    echo "Impossível";\n}\n?>`, conceitos: ['Matriz', 'Condição'], dicas: ['Verifique a compatibilidade antes de multiplicar.'] }
        },
        {
          enunciado: 'Verifique se uma matriz é diagonal.',
          fields: [{ name: 'matriz', label: 'Matriz (linhas separadas por ; e colunas por vírgula)', type: 'text' }],
          executar: (values) => {
            const linhas = values.matriz.split(';').map((linha) => linha.split(',').map((n) => Number(n.trim())));
            let diagonal = true;
            linhas.forEach((linha, i) => linha.forEach((valor, j) => { if (i !== j && valor !== 0) diagonal = false; }));
            return diagonal ? 'É diagonal.' : 'Não é diagonal.';
          },
          entender: { explicacao: 'Uma matriz diagonal possui valores diferentes de zero apenas na diagonal principal.', codigo: `<?php\n\n$matriz = [[2, 0], [0, 3]];\n$diagonal = true;\nfor ($i = 0; $i < count($matriz); $i++) {\n    for ($j = 0; $j < count($matriz[$i]); $j++) {\n        if ($i !== $j && $matriz[$i][$j] != 0) {\n            $diagonal = false;\n        }\n    }\n}\necho $diagonal ? "É diagonal" : "Não é diagonal";\n?>`, conceitos: ['Matriz', 'Loop'], dicas: ['Apenas os elementos da diagonal principal podem ser diferentes de zero.'] }
        },
        {
          enunciado: 'Resolva o exercício do Campo Minado gerando a matriz de vizinhança.',
          fields: [{ name: 'matriz', label: 'Matriz (linhas separadas por ; e colunas por vírgula)', type: 'text' }],
          executar: (values) => `A lógica de vizinhança pode ser implementada a partir da matriz informada.`,
          entender: { explicacao: 'Calcule quantas minas existem nas posições vizinhas.', codigo: `<?php\n\n// Exemplo de implementação para Campo Minado\n$matriz = [[1, 0], [0, 1]];\n// A lógica pode ser expandida conforme necessário.\n?>`, conceitos: ['Matriz', 'Vizinhança'], dicas: ['Conte as bombinhas nas posições adjacentes.'] }
        },
        {
          enunciado: 'Calcule o fatorial utilizando recursão.',
          fields: [{ name: 'n', label: 'N', type: 'number' }],
          executar: (values) => {
            const fatorial = (n) => n <= 1 ? 1 : n * fatorial(n - 1);
            return fatorial(Number(values.n));
          },
          entender: { explicacao: 'O fatorial chama a si mesmo até chegar a 1.', codigo: `<?php\n\nfunction fatorial($n) {\n    if ($n <= 1) {\n        return 1;\n    }\n    return $n * fatorial($n - 1);\n}\necho fatorial(5);\n?>`, conceitos: ['Recursão', 'Função'], dicas: ['Defina uma condição de parada.'] }
        },
        {
          enunciado: 'Verifique se um número é primo utilizando recursão.',
          fields: [{ name: 'n', label: 'N', type: 'number' }],
          executar: (values) => {
            const isPrimo = (n, divisor = 2) => n < 2 ? false : divisor > Math.sqrt(n) ? true : n % divisor === 0 ? false : isPrimo(n, divisor + 1);
            return isPrimo(Number(values.n)) ? 'É primo.' : 'Não é primo.';
          },
          entender: { explicacao: 'A recursão testa divisores até encontrar uma resposta.', codigo: `<?php\n\nfunction primo($n, $divisor = 2) {\n    if ($n < 2) return false;\n    if ($divisor > sqrt($n)) return true;\n    if ($n % $divisor === 0) return false;\n    return primo($n, $divisor + 1);\n}\necho primo(17) ? "É primo" : "Não é primo";\n?>`, conceitos: ['Recursão', 'Primo'], dicas: ['Defina o próximo divisor.'] }
        },
        {
          enunciado: 'Calcule a soma dos dígitos utilizando recursão.',
          fields: [{ name: 'n', label: 'Número', type: 'number' }],
          executar: (values) => {
            const somaDigitos = (n) => n < 10 ? n : (n % 10) + somaDigitos(Math.floor(n / 10));
            return somaDigitos(Number(values.n));
          },
          entender: { explicacao: 'Separe o último dígito e some com o restante.', codigo: `<?php\n\nfunction somaDigitos($n) {\n    if ($n < 10) {\n        return $n;\n    }\n    return ($n % 10) + somaDigitos(intval($n / 10));\n}\necho somaDigitos(123);\n?>`, conceitos: ['Recursão', 'Divisão'], dicas: ['Use o resto da divisão por 10.'] }
        },
        {
          enunciado: 'Calcule a potência utilizando recursão.',
          fields: [{ name: 'base', label: 'Base', type: 'number' }, { name: 'expoente', label: 'Expoente', type: 'number' }],
          executar: (values) => {
            const potencia = (base, expoente) => expoente === 0 ? 1 : base * potencia(base, expoente - 1);
            return potencia(Number(values.base), Number(values.expoente));
          },
          entender: { explicacao: 'Multiplique a base pelo resultado da potência menor.', codigo: `<?php\n\nfunction potencia($base, $expoente) {\n    if ($expoente === 0) {\n        return 1;\n    }\n    return $base * potencia($base, $expoente - 1);\n}\necho potencia(2, 5);\n?>`, conceitos: ['Recursão', 'Potenciação'], dicas: ['O expoente zero encerra a recursão.'] }
        },
        {
          enunciado: 'Calcule o MDC utilizando recursão.',
          fields: [{ name: 'a', label: 'Número 1', type: 'number' }, { name: 'b', label: 'Número 2', type: 'number' }],
          executar: (values) => {
            const mdc = (a, b) => b === 0 ? a : mdc(b, a % b);
            return mdc(Number(values.a), Number(values.b));
          },
          entender: { explicacao: 'Aplique o algoritmo de Euclides.', codigo: `<?php\n\nfunction mdc($a, $b) {\n    if ($b === 0) {\n        return $a;\n    }\n    return mdc($b, $a % $b);\n}\necho mdc(48, 18);\n?>`, conceitos: ['Recursão', 'MDC'], dicas: ['Use o resto da divisão.'] }
        },
        {
          enunciado: 'Inverta uma string utilizando recursão.',
          fields: [{ name: 'texto', label: 'Texto', type: 'text' }],
          executar: (values) => values.texto.split('').reverse().join(''),
          entender: { explicacao: 'A recursão pega o último caractere e chama a função com o restante.', codigo: `<?php\n\nfunction inverter($texto) {\n    if (strlen($texto) <= 1) {\n        return $texto;\n    }\n    return $texto[strlen($texto) - 1] . inverter(substr($texto, 0, -1));\n}\necho inverter("php");\n?>`, conceitos: ['Recursão', 'String'], dicas: ['Defina a condição de parada.'] }
        },
        {
          enunciado: 'Encontre o menor valor de um vetor utilizando recursão.',
          fields: [{ name: 'vetor', label: 'Vetor (separe por vírgula)', type: 'text' }],
          executar: (values) => values.vetor.split(',').map((n) => Number(n.trim())).reduce((a, b) => Math.min(a, b)),
          entender: { explicacao: 'Compare o primeiro elemento com o resto do vetor.', codigo: `<?php\n\nfunction menor($vetor) {\n    if (count($vetor) === 1) {\n        return $vetor[0];\n    }\n    $resto = array_slice($vetor, 1);\n    return min($vetor[0], menor($resto));\n}\necho menor([4, 1, 3]);\n?>`, conceitos: ['Recursão', 'Arrays'], dicas: ['Divida o vetor em cabeça e cauda.'] }
        },
        {
          enunciado: 'Verifique se uma palavra é um palíndromo utilizando recursão.',
          fields: [{ name: 'palavra', label: 'Palavra', type: 'text' }],
          executar: (values) => {
            const isPal = (texto) => texto.length <= 1 ? true : texto[0] === texto[texto.length - 1] && isPal(texto.slice(1, -1));
            return isPal(values.palavra.trim().toLowerCase()) ? 'É um palíndromo.' : 'Não é um palíndromo.';
          },
          entender: { explicacao: 'Compare o primeiro e o último caractere e chame a função com o interior.', codigo: `<?php\n\nfunction palindromo($palavra) {\n    if (strlen($palavra) <= 1) {\n        return true;\n    }\n    return $palavra[0] === $palavra[strlen($palavra) - 1] && palindromo(substr($palavra, 1, -1));\n}\necho palindromo("arara") ? "É palíndromo" : "Não é";\n?>`, conceitos: ['Recursão', 'String'], dicas: ['A palavra vazia ou com um caractere é palíndromo.'] }
        },
        {
          enunciado: 'Calcule a soma dos elementos de um vetor utilizando recursão.',
          fields: [{ name: 'vetor', label: 'Vetor (separe por vírgula)', type: 'text' }],
          executar: (values) => values.vetor.split(',').map((n) => Number(n.trim())).reduce((a, b) => a + b, 0),
          entender: { explicacao: 'Some o primeiro elemento com a soma do resto do vetor.', codigo: `<?php\n\nfunction somaVetor($vetor) {\n    if (count($vetor) === 0) {\n        return 0;\n    }\n    return $vetor[0] + somaVetor(array_slice($vetor, 1));\n}\necho somaVetor([1, 2, 3, 4]);\n?>`, conceitos: ['Recursão', 'Arrays'], dicas: ['Defina o caso base para vetor vazio.'] }
        }
      ]
    }
  ];

  const createExerciseCard = (exercise, number) => {
    const card = document.createElement('section');
    card.className = 'card exercise-card';
    const title = document.createElement('h3');
    title.textContent = `Exercício ${String(number).padStart(2, '0')}`;
    card.appendChild(title);

    const p = document.createElement('p');
    p.textContent = exercise.enunciado;
    card.appendChild(p);

    const fieldsWrapper = document.createElement('div');
    fieldsWrapper.className = 'field-group';
    exercise.fields.forEach((field) => {
      const label = document.createElement('label');
      label.textContent = field.label;
      const input = document.createElement(field.type === 'textarea' ? 'textarea' : 'input');
      input.name = field.name;
      input.type = field.type === 'number' ? 'number' : field.type === 'text' ? 'text' : 'text';
      input.placeholder = field.label;
      label.appendChild(input);
      fieldsWrapper.appendChild(label);
    });
    card.appendChild(fieldsWrapper);

    const actions = document.createElement('div');
    actions.className = 'actions';

    const runBtn = document.createElement('button');
    runBtn.className = 'btn btn-exec';
    runBtn.textContent = 'Executar';
    runBtn.addEventListener('click', () => {
      const values = {};
      exercise.fields.forEach((field) => {
        const input = card.querySelector(`[name="${field.name}"]`);
        values[field.name] = input ? input.value : '';
      });
      const result = exercise.executar(values);
      resultBox.innerHTML = `<strong>Resultado</strong><br>${String(result).replace(/\n/g, '<br>')}`;
      resultBox.style.display = 'block';
    });

    const explainBtn = document.createElement('button');
    explainBtn.className = 'btn btn-understand';
    explainBtn.textContent = 'Entender';
    explainBtn.addEventListener('click', () => {
      understandBox.innerHTML = `
        <h4>Explicação</h4>
        <p>${exercise.entender.explicacao}</p>
        <h4>Código PHP completo</h4>
        <pre>${exercise.entender.codigo}</pre>
        <h4>Código comentado</h4>
        <p>${exercise.entender.codigo.replace(/\n/g, '<br>')}</p>
        <h4>Conceitos utilizados</h4>
        <ul>${exercise.entender.conceitos.map((item) => `<li>${item}</li>`).join('')}</ul>
        <h4>Dicas</h4>
        <ul>${exercise.entender.dicas.map((item) => `<li>${item}</li>`).join('')}</ul>
      `;
      understandBox.style.display = 'block';
    });

    const resultBox = document.createElement('div');
    resultBox.className = 'result-box';
    resultBox.style.display = 'none';

    const understandBox = document.createElement('div');
    understandBox.className = 'understand-box';
    understandBox.style.display = 'none';

    actions.appendChild(runBtn);
    actions.appendChild(explainBtn);
    card.appendChild(actions);
    card.appendChild(resultBox);
    card.appendChild(understandBox);
    return card;
  };

  let counter = 1;

  categorias.forEach((categoria) => {
    const section = document.createElement('section');
    section.className = 'categoria';
    const h2 = document.createElement('h2');
    h2.textContent = categoria.titulo;
    section.appendChild(h2);

    categoria.exercicios.forEach((exercise) => {
      const card = createExerciseCard(exercise, counter);
      section.appendChild(card);
      counter += 1;
    });

    container.appendChild(section);
  });
});
