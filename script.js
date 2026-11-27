/*
  NETTO.DEV — PORTFÓLIO
  Feito com JavaScript puro.
  Aqui ficam os filtros e as demonstrações de cada exercício.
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
      const show = button.dataset.filter === 'todos' || card.dataset.tech === button.dataset.filter;
      card.hidden = !show;
      if (show) visible++;
    });
    count.textContent = `${String(visible).padStart(2,'0')} ${visible === 1 ? 'PROJETO' : 'PROJETOS'}`;
  });
});

// ======= DEMONSTRAÇÕES INTERATIVAS =======
const dialog = document.querySelector('#demo-dialog');
const title = document.querySelector('#dialog-title');
const description = document.querySelector('#dialog-description');
const inputs = document.querySelector('#demo-inputs');
const output = document.querySelector('#demo-output');
const form = document.querySelector('#demo-form');
const close = document.querySelector('#close-dialog');
let activeDemo = null;

// Definição simples dos campos exibidos em cada demonstração.
const demos = {
  fizzbuzz: {
    title: 'FizzBuzz', description: 'Experimente um número inteiro para receber Fizz, Buzz, FizzBuzz ou o próprio número.',
    fields: [{name:'numero', label:'Número inteiro', value:'30', type:'number', step:'1'}],
    run: v => {
      const n = requireNumber(v.numero, 'Número', true);
      return n % 15 === 0 ? 'FizzBuzz' : n % 3 === 0 ? 'Fizz' : n % 5 === 0 ? 'Buzz' : String(n);
    }
  },
  media: {
    title: 'Média escolar', description: 'Digite notas de 0 a 100 separadas por vírgula. Ex.: 70, 80, 60, 70.',
    fields: [{name:'notas',label:'Lista de notas',value:'70, 80, 60, 70',type:'text'}],
    run: v => {
      const raw = v.notas.split(',').map(s=>s.trim());
      if (!raw.length || raw.some(s=>s==='' || !Number.isFinite(Number(s)))) throw Error('Digite notas válidas separadas por vírgula.');
      const notas = raw.map(Number);
      if (notas.some(n=>n<0 || n>100)) throw Error('As notas devem estar entre 0 e 100.');
      let soma = 0;
      for (const valor of notas) soma += valor;
      const media = soma / notas.length;
      const letra = media<60?'E':media<70?'D':media<80?'C':media<90?'B':'A';
      return `Média: ${media.toFixed(2).replace('.', ',')}\nConceito ${letra} — ${media>=70?'Aprovado!':'Reprovado.'}`;
    }
  },
  radar: {
    title: 'Radar de velocidade', description: 'Simulação didática com limite de 60 km/h, 1 ponto a cada 5 km/h completos acima do limite e suspensão a partir de 12 pontos. Não representa a legislação real.',
    fields: [{name:'velocidade', label:'Velocidade (km/h)', value:'80', type:'number',step:'any'}],
    run: v => {
      const n = requireNumber(v.velocidade,'Velocidade');
      if(n<0)throw Error('Digite uma velocidade não negativa.');
      if(n<=60)return 'Tudo certo! Dentro do limite.';
      const pontos=Math.floor((n-60)/5);
      return pontos>=12?'Carteira suspensa! (na regra fictícia do exercício)':`Você recebeu ${pontos} ponto(s) na regra do exercício.`;
    }
  },
  maior: {
    title: 'Maior número', description: 'Compare dois números e veja o resultado.',
    fields: [{name:'a',label:'Primeiro número',value:'41',type:'number',step:'any'},{name:'b',label:'Segundo número',value:'20',type:'number',step:'any'}],
    run: v => {
      const a=requireNumber(v.a,'Primeiro número'), b=requireNumber(v.b,'Segundo número');
      if(a===b)return `Os números ${a} e ${b} são iguais.`;
      return `O maior número entre ${a} e ${b} é ${a>b?a:b}.`;
    }
  },
  strings: {
    title: 'Propriedades string', description: 'Veja o for...in e o typeof filtrando um objeto de exemplo com dados fictícios.',
    fields: [],
    run: () => {
      const usuario={nome:'Pessoa Exemplo',idade:19,curso:'ADS',ano:2026,cidade:'Recife'};
      const linhas=[];
      for(const cadastro in usuario){if(typeof usuario[cadastro]==='string')linhas.push(`${cadastro}: ${usuario[cadastro]}`)}
      return linhas.join('\n');
    }
  },
  troca: {
    title: 'Troca de valores', description: 'Troque os valores de duas variáveis.',
    fields:[{name:'a',label:'Variável A',value:'10',type:'text'},{name:'b',label:'Variável B',value:'20',type:'text'}],
    run: v=>`ANTES\na = ${v.a}\nb = ${v.b}\n\nDEPOIS\na = ${v.b}\nb = ${v.a}`
  },
  paridade: {
    title: 'Par ou ímpar', description: 'Descubra se o número inteiro é par ou ímpar.',
    fields:[{name:'numero',label:'Número inteiro',value:'13',type:'number',step:'1'}],
    run: v=>{const n=requireNumber(v.numero,'Número',true);return `${n} é ${n%2===0?'PAR':'ÍMPAR'}.`;}
  }
};

function requireNumber(value,label,integer=false){
  if(value.trim()==='' || !Number.isFinite(Number(value)))throw Error(`${label}: informe um número válido.`);
  const n=Number(value);
  if(integer && !Number.isInteger(n))throw Error(`${label}: informe um número inteiro.`);
  return n;
}

// Permite abrir a demonstração pelo botão de cada card.
document.querySelectorAll('[data-demo]').forEach(button=>{
  button.addEventListener('click',()=>{
    activeDemo=demos[button.dataset.demo];
    if(!activeDemo)return;
    title.textContent=activeDemo.title;
    description.textContent=activeDemo.description;
    inputs.replaceChildren();
    for(const field of activeDemo.fields){
      const wrap=document.createElement('div');wrap.className='demo-field';
      const label=document.createElement('label'); label.htmlFor=`input-${field.name}`;label.textContent=field.label;
      const input=document.createElement('input');input.id=`input-${field.name}`;input.name=field.name;input.type=field.type;input.value=field.value;input.required=true;
      if(field.step)input.step=field.step;
      wrap.append(label,input);inputs.append(wrap);
    }
    output.textContent='Preencha os campos e clique em Executar.';
    dialog.showModal();
  });
});
form.addEventListener('submit',event=>{
  event.preventDefault();
  if(!activeDemo)return;
  const values=Object.fromEntries(new FormData(form).entries());
  try{ output.textContent=activeDemo.run(values); }
  catch(err){ output.textContent=`Erro: ${err.message}`; }
});
close.addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
document.querySelector('#year').textContent=new Date().getFullYear();
