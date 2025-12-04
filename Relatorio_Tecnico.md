Relatório Técnico: Desenvolvimento Web com CRUD (Arcana Library)

Nicho: Biblioteca Digital
Objeto CRUD: Livros

1. Fase de Planejamento

Empresa Fictícia e Nicho

A empresa fictícia é a Arcana Library, uma biblioteca digital focada em catalogação e acesso simplificado a obras literárias. O nicho de mercado é o gerenciamento de conteúdo para acervos.

Modelo de Dados

O módulo CRUD gerencia a entidade Livro.
| Campo | Tipo de Dado | Descrição |
| :---: | :---: | :---: |
| id | INTEGER | Chave primária (auto-incremento) |
| titulo | TEXT | Título do Livro |
| autor | TEXT | Nome do Autor |
| ano_publicacao | INTEGER | Ano de lançamento |
| genero | TEXT | Gênero literário (ex: Fantasia) |
| sinopse | TEXT | Resumo da obra |

Design e Wireframes

Site Institucional (index.html): Layout de página única (One Page) com navegação entre seções (Home, Catálogo, Sobre, Contato) utilizando a biblioteca Bootstrap para um design responsivo e moderno.

Painel de Administração (admin.html): Tela de login (login.html) protegendo o painel. O painel é composto por um formulário unificado (para C/U) e uma tabela de dados (para R/D).

2. Desenvolvimento do Front-End

Tecnologias: HTML5, CSS (Bootstrap 5), JavaScript puro.

O Front-End foi desenvolvido para ser totalmente responsivo (garantido pelas classes do Bootstrap, como row, col-md-6, container). A usabilidade foi focada no Painel Admin:

Funções Assíncronas: Uso de fetch() para comunicação com a API em formato JSON.

Single-Form C/U: O mesmo formulário é reutilizado para criar novos itens (POST) e para editar itens existentes (PUT), determinado pela presença ou ausência do livro-id oculto.

Autenticação: O JavaScript verifica a presença do authToken no localStorage antes de permitir o acesso a admin.html e inclui este token no cabeçalho Authorization: Bearer <token> em todas as requisições protegidas.

3. Desenvolvimento do Back-End

Tecnologias: Node.js (v20+), Express.js.
Banco de Dados: SQLite, acessado via sqlite3.

Arquitetura

Foi utilizada uma arquitetura simples de API RESTful:

Operação

Método HTTP

Rota (Exemplo)

Proteção

Criar

POST

/api/livros

JWT Auth

Ler (Todos/Um)

GET

/api/livros ou /:id

Público

Atualizar

PUT

/api/livros/:id

JWT Auth

Excluir

DELETE

/api/livros/:id

JWT Auth

Implementação do CRUD

As operações de banco de dados (db.run, db.all, db.get) estão centralizadas nas rotas do Express. A validação de dados básicos (Título e Autor) é feita na camada do Back-End antes da inserção/atualização.

Sistema de Autenticação

A autenticação é feita com JSON Web Tokens (JWT):

O cliente envia username e password para a rota /login.

O servidor valida as credenciais (admin/123456).

Em caso de sucesso, um JWT é gerado e enviado de volta ao cliente.

O cliente armazena este token.

Em rotas protegidas (POST, PUT, DELETE), o cliente envia o token no cabeçalho Authorization.

O authMiddleware no server.js decodifica e verifica a validade do token antes de permitir o acesso à rota CRUD.

4. Integração e Desafios

Integração Front-End e Back-End

A integração foi realizada via chamadas AJAX (função fetch() do JavaScript). O Front-End consome os dados (GET) para popular o catálogo público e o painel de gerenciamento, e envia dados (POST/PUT/DELETE) para a API, sempre manipulando o token JWT para manter a sessão ativa e autorizada.

Desafios e Soluções

Desafio 1: CORS: O Front-End e Back-End rodam em diferentes "portas" (o Front-End localmente, e o Back-End na porta 3000). Solução: Uso do módulo cors no Express.js para permitir que o Front-End acesse a API.

Desafio 2: Proteção de Rotas: Garantir que o CRUD não fosse público. Solução: Implementação do authMiddleware no Express para interceptar requisições e verificar o token antes de permitir qualquer modificação (C/U/D) no banco de dados.

5. Divisão de Tarefas

O projeto foi desenvolvido individualmente, abrangendo todas as responsabilidades do ciclo de desenvolvimento Full Stack: Planejamento, Back-End (API/BD/Auth), Front-End (UI/UX/Interatividade) e Documentação.