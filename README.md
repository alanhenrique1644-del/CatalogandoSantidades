# Catalogando Santidades

Catálogo de santos e beatos em React e Vite. As 18 categorias usam as faixas ilustradas do projeto original. As imagens, os textos e as fontes ficam no próprio projeto.

## Abrir e editar

Para ver o site, abra **previa.html** no navegador. O arquivo funciona sozinho, inclusive offline.

Para editar, extraia o ZIP e abra a pasta **catalogando-santidades** no VS Code. No terminal dessa pasta, com Node.js 22.12 ou mais recente, execute os dois comandos abaixo. O Vite mostra o endereço local e atualiza a página enquanto você edita.

```sh
npm ci
npm run dev
```

## Onde editar

| O que você quer mudar                                                | Arquivo ou pasta                                                                                      |
| -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Ordem, nome, cor e fonte de cada categoria                           | `src/data/categorias.json`                                                                            |
| Textos, imagens, capítulos e categorias de um santo                  | `src/data/santos/`, com um JSON por pessoa                                                            |
| Capa de cada biografia                                               | Os campos `name` e `banner` do próprio santo                                                          |
| Layout do banner ou da leitura                                       | `src/components/leitura/CapaSanto.jsx`, `src/pages/Biografia.jsx` e `src/styles/leitura.css`          |
| Cabeçalho, menu e logo                                               | `src/components/layout/Cabecalho.jsx`, `src/components/layout/Marca.jsx` e `src/styles/cabecalho.css` |
| Título da home, placas de contagem e botões ilustrados               | `src/components/inicio/CapaInicio.jsx` e `src/styles/inicio.css`                                      |
| Janelas de biografias e seu brilho                                   | `src/components/catalogo/MosaicoSantos.jsx` e `src/styles/inicio.css`                                 |
| Página de categorias, página de uma categoria e hover de suas faixas | `src/pages/Categorias.jsx`, `src/pages/Categoria.jsx` e `src/styles/categorias.css`                   |
| Cartão de um santo na categoria                                      | `src/components/catalogo/CardSanto.jsx` e `src/styles/cards-santos.css`                               |
| Carrossel e galeria de populares                                     | `src/components/inicio/` e `src/styles/galerias.css`                                                  |
| Fotos, artes e fontes locais                                         | `public/assets/`                                                                                      |

### Botões de categoria das biografias e dos cartões

O componente compartilhado fica em `src/components/catalogo/EtiquetasCategoria.jsx` e seu estilo em `src/styles/etiquetas.css`. As cores `tagBackground` e `tagInk`, o símbolo `tagIcon` e os nomes no singular e feminino em `labels` ficam na ficha de cada categoria em `src/data/categorias.json`. Assim, “Jovem” leva a Jovens e “Beata” leva a Beatos. Só aparecem botões de categorias existentes que constam em `categories` na ficha do santo. Os símbolos recortados das artes originais ficam em `public/assets/category-icons/`.

### Trocar a fonte de Casados

Em `src/data/categorias.json`, procure `"id": "casados"`. O campo `titleFont` está como `"Great Vibes"`. Troque esse valor pelo nome da família que quiser usar. O campo `accent` controla a cor do título e da moldura. O campo `ink` controla a cor do nome sobre a faixa do Canva.

Cada categoria já tem sua própria família. Para incluir uma fonte nova, coloque o arquivo em `public/assets/fonts/categorias/` e acrescente um bloco em `src/styles/fontes-categorias.css`, seguindo um dos existentes. Use o mesmo nome em `font-family` e `titleFont`.

### Adicionar uma biografia

1. Duplique `src/data/santos/carlo-acutis.json` e dê ao novo arquivo o identificador da pessoa, em minúsculas e com hífens.
2. Altere `id`, nome, dados biográficos, fontes e capítulos. Em `categories`, use os identificadores de `categorias.json`. Em `tags`, escreva as palavras que aparecerão no cartão.
3. Coloque as fotos em `public/assets/`. Se salvar `novo-santo.webp`, escreva `"image": "novo-santo"`. O campo `hover` é opcional. Para usar outra imagem na capa, ajuste `banner.portrait`. O enquadramento fica em `banner.focalPoint`, por exemplo `"50% 25%"`. Para formatos como JPG e PNG, informe o nome com extensão.
4. Insira cada capítulo em `sections`, com `id`, `title` e uma lista de `paragraphs`. Para colocar uma imagem mesclada à margem branca, indique o arquivo em `artwork` nesse capítulo. A ficha da Sandra também mostra como incluir uma imagem no meio do texto, frases e oração.
5. Use `order` para ordenar o mosaico. Para incluir a pessoa em **Santos populares**, defina `popularOrder`. Apague esse campo da cópia quando quiser deixá-la apenas no catálogo geral.

A página passa a responder em `#/santo/seu-identificador`. Os totais da home, a busca e os cartões das categorias são calculados a partir dos arquivos. Os favoritos de cada visitante ficam no navegador.

### Criar a versão para publicar

```sh
npm run build
```

O Vite grava o site estático em **dist/**. Para conferir esse build, rode `npm run preview`. As rotas com `#/` também funcionam quando o site está hospedado na subpasta de um repositório.

Para atualizar o arquivo que abre com dois cliques, rode o comando abaixo. Ele refaz o build e grava uma nova **previa.html** na raiz.

```sh
npm run preview:html
```

Os componentes Masonry, TiltedCard, CircularCarousel e CircularGallery estão em `src/components/react-bits/`. A licença acompanha o projeto em `REACT-BITS-LICENSE.md`. Os arquivos das fontes adicionais e suas licenças estão em `public/assets/fonts/`.
