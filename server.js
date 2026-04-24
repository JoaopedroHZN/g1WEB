const express = require('express');
const app = express();
const db = require('./src/database');
const PORT = 3000;
const router = express.Router();

app.use(express.json());
app.use(express.Router());


//
app.get('/', (req,res) =>{
    res.status(200).send('Servidor Funcionando !');
});

app.listen(PORT, () =>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

//Produtoras
//Listar todas as produtoras
router.get('/', (req, res) => {
    const sql = 'SELECT * FROM produtoras';

    db.all(sql, [], (err, rows) =>{
        if (err){
            return res.status(400).json({error: err.message});
        }
        res.json(rows);
    });
});

//Cadastrar Produtoras
router.post('/', (req,res) =>{
    const {nome, cnpj, website} = req.body;

    const sql = `INSERT INTO produtoras (nome, cnpj, website) 
    VALUES (?,?,?)`;

    const params = [nome, cnpj, website];
    db.run(sql,params, function(err){
        if(err){
            return res.status(400).json({err:message});
        }
        res.status(201).json({id:this.lastID, ...req.body});
    });
});


//Jogos
//Cadastrar
router.post('/', (req,res) =>{
    const {titulo, preco, id_produtora} = req.body;

    const sql = `INSERT INTO produtoras (titulo, preco, id_produtora) 
    VALUES (?,?,?)`;

    const params = [titulo, preco, id_produtora];
    db.run(sql,params, function(err){
        if(err){
            return res.status(400).json({err:message});
        }
        res.status(201).json({id:this.lastID, ...req.body});
    });
});

//Atualizar preco
router.put('/:id', (req,res) =>{
    const { id } = req.params;
    const {titulo, preco , id_produtora} = req.body;
    
    const sql = `UPDATE jogos SET
                preco = ? WHERE id = ?`;
    const params = [titulo, preco, id_produtora];
    db.run(sql, this.params, function(err){
        if (err){
            return res.status(400).json({error: err.message});
        }
        if (this.changes === 0){
            return res.status(404).json({error:"Jogo nao encontrado !"});
        }
        res.json({mensagem: "Preco atualizado com sucesso"});
    });
});

//Listar todos

router.get('/', (req,res) =>{
    const sql = 'SELECT * FROM jogos';
    db.all(sql, [], (err,rows) =>{
        if (err){
            return res.status(400).json({error:err.message});
        }
        res.json(rows);
    });
});

//Buscar preco
router.get('/busca', (req,res) => {
    const {preco} = req.query;
    if (!preco){
        return res.status(400).json({error: "Informe um preco para a busca"});
    }

    const sql = "SELECT * FROM jogos WHERE preco LIKE ? ";
    const termoBusca = `%${preco}`;

    db.all(sql, [termoBusca], (err,rows) =>{
        if (err){
            return res.status(400).json({error: message});
        }
        res.json(rows);
    });
});

//Usuarios

//Cadastrar
router.post('/', (req,res) =>{
    const {nome, cpf, email} = req.body;

    const sql = `INSERT INTO usuarios (nome, cpf, email) 
    VALUES (?,?,?)`;

    const params = [nome, cpf, email];
    db.run(sql,params, function(err){
        if(err){
            return res.status(400).json({err:message});
        }
        res.status(201).json({id:this.lastID, ...req.body});
    });
});

//Atualizar
router.put('/:id', (req,res) =>{
    const { id } = req.params;
    const {nome, cpf , email} = req.body;
    
    const sql = `UPDATE usuarios SET
                nome = ?, cpf = ?, email = ? WHERE id = ?`;
    const params = [nome, cpf, email];
    db.run(sql, this.params, function(err){
        if (err){
            return res.status(400).json({error: err.message});
        }
        if (this.changes === 0){
            return res.status(404).json({error:"Usuario nao encontrado !"});
        }
        res.json({mensagem: "Usuario atualizado com sucesso"});
    });
});

//Buscar por CPF
router.get('/busca', (req,res) => {
    const {cpf} = req.query;
    if (!cpf){
        return res.status(400).json({error: "Informe um cpf para a busca"});
    }

    const sql = "SELECT * FROM usuarios WHERE cpf LIKE ? ";
    const termoBusca = `%${cpf}`;

    db.all(sql, [termoBusca], (err,rows) =>{
        if (err){
            return res.status(400).json({error: message});
        }
        res.json(rows);
    });
});

//Apagar conta
router.delete('/:id', (req, res) =>{
    const {id} = req.params;
    const sql = "DELETE FROM USUARIOS WHERE id = ? ";

    db.run(sql, [id], function(err){
        if (err){
            return res.status(400).json({error: err.message});
        }
        res.status(204).send();
    });
});



//Biblioteca
//Cadastrar
router.post('/', (req,res) =>{
    const {id_usuario,id_jogo,horas_jogadas} = req.body;

    const sql = `INSERT INTO biblioteca (id_usuario, id_jogo, horas_jogadas) 
    VALUES (?,?,?)`;

    const params = [id_usuario,id_jogo, horas_jogadas];
    db.run(sql,params, function(err){
        if(err){
            return res.status(400).json({err:message});
        }
        res.status(201).json({id:this.lastID, ...req.body});
    });
});

//Atualizar Horas
router.put('/:id', (req,res) =>{
    const { id } = req.params;
    const {id_usuario, id_jogo , horas_jogadas} = req.body;
    
    const sql = `UPDATE biblioteca SET
                horas_jogadas = ? WHERE id = ?`;
    const params = [id_usuario, id_jogo, horas_jogadas];
    db.run(sql, this.params, function(err){
        if (err){
            return res.status(400).json({error: err.message});
        }
        if (this.changes === 0){
            return res.status(404).json({error:"Jogo nao encontrado !"});
        }
        res.json({mensagem: "Horas atualizado com sucesso"});
    });
});


module.exports = router;