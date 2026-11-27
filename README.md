# NETTO.DEV — Portfólio pessoal

Site de portfólio com identidade original inspirada na estética de Bleach: preto, laranja, espada abstrata, referências discretas a evolução e energia espiritual. Criado com HTML, CSS e JavaScript puros, sem bibliotecas obrigatórias.

## Como testar no VS Code

1. Abra a pasta `portfolio-netto` no VS Code.
2. Abra `index.html` no navegador (ou use a extensão Live Server, opcional).
3. Teste o filtro de projetos e os botões "Testar demonstração".

## Como personalizar

- **Nome e textos**: edite `index.html` (busque `José Edson`, `Meu código`, `Sobre mim`).
- **Cores**: edite o bloco `:root` do `style.css`. Cor principal: `--orange:#ff7b26`.
- **Cartões de projetos**: estão dentro de `<div class="projects-grid" ...>` em `index.html`.
- **Lógica das demonstrações**: está no objeto `demos` de `script.js`.
- **Links**: atualize os URLs do GitHub e LinkedIn em `index.html` se necessário.
- **Foto pessoal**: opcional; pode adicionar uma imagem sua na seção `#sobre`, mas evite colocar dados sensíveis.

### Como adicionar um novo mini projeto

1. Copie um `<article class="project-card" ...>` da seção de projetos em `index.html`.
2. Troque o título, a descrição e as tags.
3. Se o código estiver público, substitua o botão de demonstração por um link `<a class="card-link" href="https://github.com/..." target="_blank" rel="noopener noreferrer">Ver código no GitHub ↗</a>`.
4. Se quiser uma demonstração, crie uma nova entrada no objeto `demos` em `script.js` e use `<button class="card-link" data-demo="nome-da-demo">Testar demonstração ↗</button>`.
5. Mantenha `data-tech="javascript"` ou `data-tech="java"` para os filtros funcionarem.

**Atenção:** os exercícios de JavaScript descritos no portfólio foram baseados nas atividades do usuário durante os estudos, mas seus códigos ainda precisam ser publicados em repositórios separados ou em um repositório de mini projetos. Apenas o repositório `Trabalho-de-POO` possui link para código público atualmente.

## Como publicar no GitHub Pages (site separado do README do perfil)

1. Crie no GitHub um repositório público chamado **`portfolio-netto`**.
2. Abra o repositório e use **Add file → Upload files** para enviar `index.html`, `style.css`, `script.js` e a pasta `assets/` com o ícone. Faça o commit.
3. Abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**, selecione `main` e `/(root)` e clique **Save**.
5. Após a publicação aparecer como concluída, o endereço esperado será **`https://nettocisneiros.github.io/portfolio-netto/`** (endereço esperado, ainda não publicado).
6. Adicione o endereço do site à seção de contato do GitHub, ao LinkedIn e ao currículo.

Documentação oficial: https://docs.github.com/pt/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Avisos

- Não publique CPF, documentos pessoais, senhas ou dados privados em repositórios.
- GitHub Pages é adequado para HTML/CSS/JS estáticos. Para APIs Node.js com servidor real, será necessário outro serviço de hospedagem.
- A arte do site é CSS e SVG original, inspirada em estética de anime, sem usar imagens oficiais de Bleach.
