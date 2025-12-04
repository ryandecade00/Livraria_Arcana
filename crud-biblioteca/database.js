// database.js

const sqlite3 = require('sqlite3').verbose();

// Cria ou abre o arquivo do banco de dados
const DB_PATH = 'biblioteca.db';
const db = new sqlite3.Database(DB_PATH, (err) => {
    if (err) {
        console.error('Erro ao abrir o banco de dados:', err.message);
    } else {
        console.log('Conectado ao banco de dados SQLite.');
        
        // Cria a tabela Livros se ela não existir
        db.run(`CREATE TABLE IF NOT EXISTS Livros (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            titulo TEXT NOT NULL,
            autor TEXT NOT NULL,
            ano_publicacao INTEGER,
            genero TEXT,
            sinopse TEXT
        )`, (err) => {
            if (err) {
                console.error("Erro ao criar tabela 'Livros':", err.message);
            } else {
                console.log("Tabela 'Livros' pronta.");
            }
        });
    }
});

// Exporta a conexão para ser usada no server.js
module.exports = db;