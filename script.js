/*
  NETTO.DEV — PORTFÓLIO
  Feito com JavaScript puro.
  Aqui ficam os filtros e a visualização do código de cada exercício.
*/

// ======= MENU MOBILE =======
const menuButton = document.querySelector('#menu-button');
const menu = document.querySelector('#menu');
menuButton.addEventListener('click', () => {
  const abriu = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(abriu));
  menuButton.setAttribute('aria-label', abriu ? 'Fechar menu' : 'Abrir menu');
});
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menu.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menu');
}));

// ======= FILTRO DOS PROJETOS =======
const cards = [...document.querySelectorAll('.project-card')];
const count = document.querySelector('#project-count');
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => {
      b.classList.toggle('active', b === button);
      b.setAttribute('aria-pressed', String(b === button));
    });
    let visible = 0;
    cards.forEach(card => {
      const show = button.dataset.filter === 'todos' || card.dataset.category === button.dataset.filter;
      card.hidden = !show;
      if (show) visible++;
    });
    const category = button.dataset.filter;
    const label = category === 'projeto' ? (visible === 1 ? 'PROJETO' : 'PROJETOS') : category === 'exercicio' ? (visible === 1 ? 'EXERCÍCIO' : 'EXERCÍCIOS') : (visible === 1 ? 'ITEM' : 'ITENS');
    count.textContent = `${String(visible).padStart(2,'0')} ${label}`;
  });
});

// ======= CÓDIGOS DOS EXERCICIOS (apenas exibidos, nunca executados) =======
const sources = {
  "fizzbuzz": {
    "filename": "fizzBuzz.js",
    "title": "FizzBuzz",
    "description": "A função recebe um número e utiliza o operador % para verificar a divisibilidade por 3 e 5. A condição conjunta vem primeiro, seguida das verificações individuais. Se nenhuma for atendida, o código verifica o tipo e retorna o próprio número quando for numérico.",
    "note": "A chamada fizzBuzz(30) retorna FizzBuzz. A verificação de tipo ocorre depois das divisibilidades; por isso, strings numéricas podem passar pelas primeiras condições.",
    "code": "//FizBuzz\n//Divisivel por 3 => Fizz\n//Divisivel por 5 => Buzz\n//Divisivel por 3 e 5 => FizzBuzz\n\nfunction fizzBuzz(numero){\nif(numero % 3 === 0 && numero % 5 === 0){\n    return(\"FizzBuzz\")\n}\nelse if(numero % 3 === 0){\n    return(\"Fizz\")\n}\nelse if(numero % 5 === 0){\n    return(\"Buzz\")\n}\nelse if(typeof numero !== 'number'){\nreturn(\"Não é um numero\")\n}\nelse{\n    return numero\n}\n}\nconsole.log(fizzBuzz(30));\n"
  },
  "media": {
    "filename": "mediaEscolar.js",
    "title": "Média escolar",
    "description": "A função calcularMedia percorre o array com for...of, acumula as notas em soma e divide pelo número de elementos. A função mediaDoAluno recebe o resultado e usa condicionais em ordem crescente para atribuir um conceito de E a A.",
    "note": "Com [70, 80, 60, 70], a média é 70 e a mensagem indica conceito C e aprovação. O exercício pressupõe notas válidas e um array não vazio.",
    "code": "//Nota escolar\n//obter a media escolar apartir de um array\n\n// 0-59: E\n// 60-69: D\n// 70-79: C\n// 80-89: B\n// 90-100: A\n\nconst array = [70, 80, 60, 70]\n\nfunction calcularMedia(array){\nlet soma = 0;\n    for (let valor of array) {\n        soma += valor;\n    }\n    return soma /(array.length);\n}\n\nfunction mediaDoAluno(notas) {\n    \nconst media = calcularMedia(notas)\n\n    if (media < 60) {\n        return \"Sua média é E, você reprovou!\";\n    }\n    else if (media < 70) {\n        return \"Sua média é D, você reprovou!\";\n    }\n    else if (media < 80) {\n        return \"Sua média é C, você passou!\";\n    }\n    else if (media < 90) {\n        return \"Sua média é B, você passou!\";\n    }\n    else {\n        return \"Sua média é A, você passou!\";\n    }\n}\n\nconsole.log(mediaDoAluno(array))"
  },
  "radar": {
    "filename": "radarDeVelocidade.js",
    "title": "Radar de velocidade",
    "description": "O limite definido é 60 km/h. Math.floor calcula um ponto a cada 5 km/h completos acima do limite. Até 60 km/h a função retorna Tudo certo; acima do limite, retorna os pontos ou a suspensão a partir de 12 pontos.",
    "note": "A chamada verificarVelocidade(120) retorna Carteira suspença! As regras são fictícias e servem apenas ao exercício, não representam a legislação de trânsito.",
    "code": "//Velocidade maxima de até 60km\n//A cada 5 km acima do limite voce ganha 1 ponto\n//Caso pontos seja maior que 12 => \"Carteira suspença\"\n\n\nfunction verificarVelocidade(velocidade){\n    const velocidadeMaxima = 60;\n    const kmPorPonto = 5;\n    const pontos = Math.floor((velocidade - velocidadeMaxima) / kmPorPonto);\n\n if(velocidade <= 60){\n    return(\"Tudo certo.\");\n }\n else if(pontos < 12){\n return `Vocé levou ${pontos} pontos na sua carteira`;\n }\nelse{\n    return (\"Carteira suspença!\");\n}\n}\nconsole.log(verificarVelocidade(120));\n"
  },
  "maior": {
    "filename": "maiorNumero.js",
    "title": "Maior número",
    "description": "A função recebe dois parâmetros e usa if, else if e else para comparar os valores. O return devolve uma mensagem construída com template literals, indicando o maior número ou a igualdade.",
    "note": "A chamada maiorNumero(40.1, 40.01) indica que 40.1 é o maior.",
    "code": "//Escreva uma função que usa 2 numeros e retorna o maior entre eles\n\n\nfunction maiorNumero(num1, num2) {\n    if (num1 > num2) {\n        return `O maior número entre ${num1} e ${num2} é: ${num1}`;\n    }\n    else if (num2 > num1) {\n        return `O maior número entre ${num1} e ${num2} é: ${num2}`;\n    }\n    else {\n        return `Os números ${num1} e ${num2} são iguais`;\n    }\n}\nconsole.log(maiorNumero(40.1, 40.01));\n\n"
  },
  "strings": {
    "filename": "encontreOString.js",
    "title": "Propriedades string",
    "description": "O objeto usuario contém propriedades de diferentes tipos. O for...in percorre os nomes das propriedades, enquanto typeof obj[cadastro] identifica o tipo de cada valor. Somente valores do tipo string são exibidos no console.",
    "note": "O código exibe as propriedades nome, email, genero e mes, ignorando as numéricas.",
    "code": "const usuario = {\n    nome: 'Joao',\n    email: 'jao123@gmail.com',\n    idade: 16,\n    genero: 'Masculino',\n    cpf: 12345678912,\n    dia: 26,\n    mes: 'fevereiro',\n    ano: 2010\n};\nexibirPropriedade(usuario);\nfunction exibirPropriedade(obj) {\n    for (const cadastro in obj)\n        if (typeof obj[cadastro] === 'string'){\n            console.log(cadastro, obj[cadastro]);\n}\n}"
  },
  "troca": {
    "filename": "trocarValoresDeVariaveis.js",
    "title": "Troca de valores",
    "description": "As variáveis a e b recebem dois textos. A variável auxiliar c guarda o valor original de a. Em seguida, a recebe b e b recebe c, realizando a troca sem perder o primeiro valor.",
    "note": "O console mostra os valores antes e depois da troca.",
    "code": "let a = 'vermellho';\nlet b = 'azul';\n\n console.log(a);\n console.log(b);\n\nlet c = a;\na = b;\nb = c;\nconsole.log(a);\nconsole.log(b);"
  },
  "paridade": {
    "filename": "imparOuPar.js",
    "title": "Par ou ímpar",
    "description": "A função recebe um limite e usa um laço for para percorrer todos os números de 1 até esse valor. O operador % verifica o resto da divisão por 2. Quando o resto é zero, o número é par; caso contrário, é ímpar.",
    "note": "A chamada imparOuPar(10) imprime a classificação de cada número de 1 a 10.",
    "code": "// Recebe um valor para avaliar\n// Função retorna se cada valor é impar ou par\nimparOuPar(10);\nfunction imparOuPar(limite) {\n    for (let i = 1; i <= limite; i++) {\n        if (i % 2 === 0) {\n            console.log(i, 'Par');\n            \n        }\n        else {\n            console.log(i, \"Impar\");\n            \n    }\n}\n}\n"
  },
  "multiplos": {
    "filename": "multiplosDe3e5.js",
    "title": "Múltiplos de 3 e 5",
    "description": "A função percorre os números de zero até o limite informado, inclusive. Usa dois acumuladores e o operador % para somar os múltiplos de 3 ou 5. O else if evita contar duas vezes os números divisíveis por ambos.",
    "note": "A chamada somarMultiplos(15) imprime 60. O código original usa i sem declaração explícita, o que funciona no modo não estrito, mas pode gerar erro no modo estrito.",
    "code": "// Criar uma função que some todos os multiplos de 3 e 5\n// dentro de um lime ex:\n// 10 -> \n// multiplos de 3 -> 3, 6 9\n// multiplos de 5 -> 5 e 10\n//resultado = 33\nsomarMultiplos(15)\nfunction somarMultiplos(num){\n    let multiplosDe3 = 0;\n    let multiplosDe5 = 0;\n    for(i = 0; i <= num; i++){\nif(i % 3 === 0){\nmultiplosDe3 += i\n}\nelse if(i % 5 === 0){\nmultiplosDe5 += i\n}\n    }\n    \n    console.log(multiplosDe3 + multiplosDe5);\n    \n}"
  }
};

const dialog = document.querySelector('#code-dialog');
const title = document.querySelector('#dialog-title');
const description = document.querySelector('#dialog-description');
const source = document.querySelector('#code-content');
const filename = document.querySelector('#code-filename');
const note = document.querySelector('#code-note');
const close = document.querySelector('#close-dialog');
document.querySelectorAll('[data-code]').forEach(button => {
  button.addEventListener('click', () => {
    const item = sources[button.dataset.code];
    if (!item) return;
    title.textContent = item.title;
    filename.textContent = item.filename;
    source.textContent = item.code;
    description.textContent = item.description;
    note.textContent = item.note;
    dialog.showModal();
    dialog.scrollTop = 0;
  });
});
close.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.querySelector('#year').textContent = new Date().getFullYear();
