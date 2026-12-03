<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/brand/logo-escuro.png">
  <img src="public/brand/logo-claro.png" alt="Tudo Incluso Store" width="386">
</picture>

# Tudo Incluso Admin

Painel administrativo da Tudo Incluso Store, um web commerce de informática que vende produtos, presta serviços e aluga equipamentos de TI. O nome brinca com a sigla: TI de Tudo Incluso e de Tecnologia da Informação.

O projeto é dividido em três repositórios:

* [tudo-incluso-store](https://github.com/fiuzaheitor/tudo-incluso-store): site do cliente
* [tudo-incluso-api](https://github.com/fiuzaheitor/tudo-incluso-api): API REST em C# usada pelos dois front-ends
* tudo-incluso-admin (este repositório): painel administrativo

## Stack

* Next.js 16.5 com App Router, Cache Components e Partial Prefetching
* React 19.3 e TypeScript
* SCSS com CSS Modules (Sass): cada componente tem o seu `.module.scss`, e as cores, raios, sombras e tamanhos ficam em `src/styles`
* Ícones do [Lucide](https://lucide.dev) (`lucide-react`)
* Fontes Space Grotesk, Geist e Geist Mono via `next/font`
* Gráficos desenhados em SVG, sem biblioteca de gráficos
* Dados buscados no navegador com `fetch` e o token do administrador

## Como rodar

Pré-requisitos: Node.js 20 ou mais novo e a [API](https://github.com/fiuzaheitor/tudo-incluso-api) rodando em `http://localhost:5080`.

```bash
npm install
cp .env.example .env.local
npm run dev
```

O painel abre em [http://localhost:3001](http://localhost:3001). Para a versão de produção:

```bash
npm run build
npm start
```

### Variáveis de ambiente

| Variável | Padrão | Uso |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:5080` | Endereço da API |
| `NEXT_PUBLIC_STORE_URL` | `http://localhost:3000` | Endereço da loja, usado no link "Ver loja", nas páginas dos itens e nas imagens com caminho relativo |

## Acesso de demonstração

| E-mail | Senha |
| --- | --- |
| `admin@tudoincluso.dev` | `Admin@123` |

Só contas com perfil de administrador entram no painel. Um login de cliente é recusado com uma mensagem explicando o motivo.

## Funcionalidades

| Rota | O que faz |
| --- | --- |
| `/login` | Entrada com e-mail e senha. O token e o usuário ficam no `localStorage` (`ti.admin.token`). Todas as outras páginas exigem login e voltam para cá quando a sessão some ou a API responde 401 ou 403. |
| `/` | Visão geral: faturamento, pedidos, ticket médio, clientes e itens no catálogo, receita por linha de negócio, gráfico de faturamento dos últimos 14 dias, pedidos por status, itens mais vendidos e pedidos recentes. |
| `/itens` | Catálogo com abas Todos, Produtos, Serviços e Locação, busca, paginação, edição e exclusão com confirmação. |
| `/itens/novo` e `/itens/[id]` | Formulário de cadastro e edição com validação, prévia da imagem, especificações no formato `Rótulo: valor` e rótulo do preço conforme o tipo (preço, preço base ou preço por dia). |
| `/categorias` | Lista com ícone e quantidade de itens. Cadastro e edição em diálogo, com prévia do ícone do Lucide. A exclusão mostra o aviso da API quando a categoria ainda tem itens. |
| `/banners` | Banners da página inicial com prévia da imagem, ordem e chave de ativo. Cadastro, edição e exclusão. |
| `/pedidos` | Pedidos com filtro por status, busca por código, nome ou e-mail e paginação. |
| `/pedidos/[id]` | Detalhes do pedido (cliente, entrega, pagamento, itens, dias de locação e totais) e troca de status. |
| `/clientes` | Clientes da loja com busca, paginação, telefone, data de cadastro, número de pedidos e total gasto. |
| `/avaliacoes` | Avaliações com link para o item na loja, nota, comentário, data e exclusão. |

As imagens aceitam uma URL `https://` completa ou um caminho começando com `/`, que aponta para um arquivo da pasta `public` da loja (por exemplo `/banners/semana-tech.webp`).

O painel funciona em telas pequenas (o menu lateral vira uma gaveta), pode ser usado só pelo teclado, tem foco visível, rótulos em todos os campos, diálogos nativos que fecham com Esc e avisos de sucesso ou erro anunciados por leitores de tela.

## Estrutura

```
src/
  app/                 só as rotas: páginas, layouts e o tratamento de erro, todas enxutas
    (painel)/          páginas protegidas pelo login, uma pasta por seção
    login/             página de login
  components/
    layout/            AdminShell, menu lateral, barra superior, menu da conta, logo e página 404
    ui/                peças genéricas: botões, campos, cartões, selos, diálogos, avisos, paginação
    auth/              formulário de login
    dashboard/         indicadores, gráfico de faturamento e blocos da visão geral
    items/             lista, carregamento e formulário de itens
    categories/        lista, formulário e ícone das categorias
    banners/           lista e formulário dos banners
    orders/            lista, detalhes e troca de status dos pedidos
    customers/         lista de clientes
    reviews/           lista de avaliações
  contexts/            ToastContext, que mostra os avisos de sucesso e erro
  hooks/               useApi (busca com o token), useQuery (filtros na URL) e useSession
  services/            cliente da API, sessão no localStorage e troca de status dos pedidos
  types/               tipos do contrato da API
  utils/               formatação em pt-BR, rótulos, validações, menu e endereços da loja
  styles/              globals.scss (base e acessibilidade), _tokens.scss e _mixins.scss
public/brand/          logo, monograma e letreiro
```

Cada componente fica numa pasta com o mesmo nome, com o `.tsx` e o `.module.scss` lado a lado.

## Identidade visual

* Fundo branco com textos em verde muito escuro, para um painel claro e fácil de ler.
* Verde `#0F5A43` como cor principal: botões principais, abas selecionadas, foco do teclado, gráfico de faturamento e item ativo do menu.
* Amarelo `#FFD23F` para destaques, como o contador de pedidos recebidos no menu.
* Cada linha de negócio tem uma cor própria, usada nas etiquetas e nos gráficos: rosa `#B23A6F` para produtos, prata `#55606D` para serviços e cobre `#A0521A` para locação.
* Logo com o monograma TI (de Tudo Incluso e de Tecnologia da Informação) e o letreiro Tudo Incluso Store, acompanhados da etiqueta Admin. O ícone da aba usa o mesmo monograma.
* Space Grotesk nos títulos, Geist no texto e Geist Mono em números, códigos e valores das tabelas.

As cores e os demais tokens ficam em `src/styles/_tokens.scss`, o logo em `src/components/layout/Logo/Logo.tsx` e os arquivos de marca em `public/brand/`.

## Referências visuais

* [Admin Inset Layout](https://21st.dev/@deltacomponents/components/admin-inset-layout): menu lateral recolhível, barra superior fixa e trilha de navegação
* [App Dashboard Layout](https://21st.dev/@shadcnstore/components/app-1): cartões de indicadores, gráfico de área e lista de atividades
* [Sidebar Icon Rail](https://21st.dev/@sean0205/components/c-sidebar-2): menu que recolhe para ícones com dicas e contadores
