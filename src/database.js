const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.resolve(__dirname,'../database.db'));

db.serialize(() => {
     
    //Produtoras
    db.run(`CREATE TABLE IF NOT EXISTS produtoras (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        cnpj TEXT NOT NULL,
        website TEX NOT NULL
        )`);

    //Jogos
    db.run(`CREATE TABLE IF NOT EXISTS jogos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        preco INTEGER NOT NULL,
        id_produtora INTEGER NOT NULL,
        FOREIGN KEY (id_produtora) REFERENCES produtoras(id)
        )`);

    //Usuarios
    db.run(`CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        cpf TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL
        )`);

    //Biblioteca
    db.run(`CREATE TABLE IF NOT EXISTS biblioteca (
        id_usuario INTEGER NOT NULL,
        id_jogo INTEGER NOT NULL,
        horas_jogadas INTEGER NOT NULL,
        FOREIGN KEY(id_usuario) REFERENCES usuarios(id),
        FOREIGN KEY(id_jogo) REFERENCES jogos(id)
        )`);
});

module.exports = db;