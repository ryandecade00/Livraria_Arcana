// server.js (Versão Final: Autenticação JWT e Servidor de Arquivos Estáticos)

const express = require('express');
const cors = require('cors');
const db = require('./database'); 
const jwt = require('jsonwebtoken'); 
const path = require('path'); 

const app = express();
const PORT = 3000;

// Variável secreta para assinar o token. Em produção, use variáveis de ambiente!
const JWT_SECRET = 'sua_chave_secreta_muito_forte_12345'; 

// --- Configuração de Autenticação Simples ---
const ADMIN_USER = 'admin';
const ADMIN_PASS = '123456'; 

// Middleware
app.use(cors()); 
app.use(express.json()); 

// --- Configuração do Caminho Front-End ---
// O __dirname aponta para o diretório atual de execução. 
// Usamos '..' para subir um nível, resolvendo o problema da pasta aninhada.
const FRONTEND_PATH = path.join(__dirname, '..');
app.use(express.static(FRONTEND_PATH)); 


/**
 * Middleware para verificar o JWT nas requisições protegidas.
 */
function authMiddleware(req, res, next) {
    // 1. Obter o token do cabeçalho de Autorização
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
        return res.status(401).json({ error: 'Acesso negado. Token não fornecido.' });
    }

    // O cabeçalho deve ser "Bearer <token>"
    const token = authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Token mal formatado.' });
    }

    // 2. Verificar e decodificar o token
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded; 
        next(); // Continua para a próxima função (a rota CRUD)
    } catch (err) {
        return res.status(403).json({ error: 'Token inválido ou expirado.' });
    }
}


// --- ROTAS PARA OS ARQUIVOS HTML (Front-End) ---
// Serve os arquivos Front-End a partir do diretório pai
app.get('/', (req, res) => {
    res.sendFile(path.join(FRONTEND_PATH, 'index.html'));
});

app.get('/login', (req, res) => {
    res.sendFile(path.join(FRONTEND_PATH, 'login.html'));
});

app.get('/admin', (req, res) => {
    res.sendFile(path.join(FRONTEND_PATH, 'admin.html'));
});


// --- Rota de Login (Não Protegida) ---
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    
    if (username === ADMIN_USER && password === ADMIN_PASS) {
        const token = jwt.sign(
            { id: 1, username: ADMIN_USER }, 
            JWT_SECRET, 
            { expiresIn: '1h' } 
        );
        
        return res.json({ token, message: 'Login realizado com sucesso.' });
    } else {
        return res.status(401).json({ error: 'Credenciais inválidas.' });
    }
});


// --- ROTAS CRUD (API) ---

// Rota de Leitura (READ - GET) - Público
app.get('/api/livros', (req, res) => {
    const sql = 'SELECT * FROM Livros ORDER BY id DESC';
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows); 
    });
});
app.get('/api/livros/:id', (req, res) => {
    const sql = 'SELECT * FROM Livros WHERE id = ?';
    db.get(sql, [req.params.id], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(404).json({ error: 'Livro não encontrado.' });
        res.json(row);
    });
});


// Rota de Criação (CREATE - POST) - PROTEGIDA
app.post('/api/livros', authMiddleware, (req, res) => {
    const { titulo, autor, ano_publicacao, genero, sinopse } = req.body;
    if (!titulo || !autor) return res.status(400).json({ error: 'Título e Autor são obrigatórios.' });

    const sql = `INSERT INTO Livros (titulo, autor, ano_publicacao, genero, sinopse) VALUES (?, ?, ?, ?, ?)`;
    const params = [titulo, autor, ano_publicacao, genero, sinopse];

    db.run(sql, params, function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Livro criado com sucesso', id: this.lastID, ...req.body });
    });
});

// Rota de Atualização (UPDATE - PUT) - PROTEGIDA
app.put('/api/livros/:id', authMiddleware, (req, res) => {
    const { titulo, autor, ano_publicacao, genero, sinopse } = req.body;
    if (!titulo || !autor) return res.status(400).json({ error: 'Título e Autor são obrigatórios.' });
    
    const sql = `UPDATE Livros SET titulo = ?, autor = ?, ano_publicacao = ?, genero = ?, sinopse = ? WHERE id = ?`;
    const params = [titulo, autor, ano_publicacao, genero, sinopse, req.params.id];

    db.run(sql, params, function (err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) return res.status(404).json({ error: 'Livro não encontrado ou sem alterações.' });
        res.json({ message: 'Livro atualizado com sucesso' });
    });
});

// Rota de Exclusão (DELETE - DELETE) - PROTEGIDA
app.delete('/api/livros/:id', authMiddleware, (req, res) => {
    const sql = 'DELETE FROM Livros WHERE id = ?';
    db.run(sql, [req.params.id], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) return res.status(404).json({ error: 'Livro não encontrado.' });
        res.json({ message: 'Livro excluído com sucesso' });
    });
});


// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log(`Página Inicial: http://localhost:3000/`);
});