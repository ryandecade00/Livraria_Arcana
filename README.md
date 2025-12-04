Projeto de Desenvolvimento Web: Arcana Library CRUD

Este projeto é um site institucional para uma biblioteca fictícia, a "Arcana Library", com um Painel de Administração protegido por autenticação (JWT) para realizar operações CRUD (Create, Read, Update, Delete) no catálogo de livros.

1. Tecnologias Utilizadas

Front-End: HTML5, CSS (Bootstrap 5), JavaScript puro.

Back-End: Node.js (Express)

Banco de Dados: SQLite (baseado em arquivo)

Autenticação: JSON Web Tokens (JWT)

2. Instalação de Dependências

Certifique-se de ter o Node.js instalado.

Na pasta raiz do projeto (crud-biblioteca), execute os comandos a seguir para instalar todas as dependências necessárias:

# Inicialização do projeto (se não foi feito)
# npm init -y

# Instalação das dependências do Back-End
npm install express sqlite3 cors jsonwebtoken


3. Configuração (Variáveis e Banco de Dados)

Banco de Dados: O banco de dados (biblioteca.db) será criado automaticamente na primeira execução do server.js. A tabela Livros será inicializada.

Variáveis de Ambiente: Não são necessários arquivos .env externos. O projeto usa a porta padrão 3000 e a chave secreta para o JWT está definida internamente no server.js (variável JWT_SECRET).

4. Execução do Projeto

Para iniciar o servidor Back-End e disponibilizar a API:

node server.js


Após executar, o servidor estará rodando em http://localhost:3000.

5. Acesso ao Sistema e Teste do CRUD

Site Público (READ): Abra o arquivo index.html em seu navegador para ver o site institucional e o catálogo público de livros.

Painel Admin (CRUD): Acesse o arquivo login.html no seu navegador.

Credenciais de Acesso Padrão (para teste do CRUD):

Campo

Valor

Usuário

admin

Senha

123456

Instrução de Teste: Faça login, adicione um novo livro, edite-o e, por fim, exclua-o para demonstrar a funcionalidade completa do CRUD protegido.