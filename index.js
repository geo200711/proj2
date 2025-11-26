import express from "express";
import {Ator, Diretor, Filme} from "./database/table.js";
const app = express();

app.use('/filmes', async (req, res) => {
    const filmes = await Filme.findAll();
    res.json(filmes);
});

app.use('/atores', async (req, res) => {
    const atores = await Ator.findAll();
    res.json(atores);
});

app.use('/diretores', async (req, res) => {
    const diretores = await Diretor.findAll();
    res.json(diretores);
});

app.use('/cadastros', async (rep, res) => {
    const at1 = await Ator.create({nome: 'Bastião', pais: 'Senegal'});
    const at2 = await Ator.create({nome: 'Ketlen', pais: 'Austrália'});
    const at3 = await Ator.create({nome: 'Germana', pais: 'Alemanha'});

    const di1 = await Diretor.create({nome: 'Ferdinando', nascimento: '11/09/1988'});
    const di2 = await Diretor.create({nome: 'Opala', nascimento: '03/01/1940'});

    const fi1 = await Filme.create({titulo: 'O pai é foda', descricao: 'péssimo', ano: '2020', DiretorId: di1.id});
    const fi2 = await Filme.create({titulo: 'A mãe é foda', descricao: 'tenebroso', ano: '2021', DiretorId: di2.id});

    await fi1.setAtors([at1, at2]);
    await fi2.setAtors([at2, at3]);

    res.end("Tudo cadastrado!");

});



app.listen(80, () => {
    console.log("Escutando...");
});