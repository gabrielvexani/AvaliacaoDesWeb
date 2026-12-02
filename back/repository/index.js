const express = require('express');
const cors = require('cors');
const repository = require('./repository');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/movimentacoes', (req, res) => {
    res.status(200).json(repository.listar());
});

app.get('/movimentacoes/:id', (req, res) => {
   const movimentacao = repository.buscar(req.params.id);

   if (!movimentacao) {
       return res.status(404).json({
        mensagem: 'Movimentação não encontrada'
       });
   }

    res.status(200).json(movimentacao);
});

app.post('/movimentacoes', (req, res) => {
    const { produto, tipo, quantidade, responsavel } = req.body;

    if (!produto || !tipo || !quantidade || !responsavel) {
        return res.status(400).json({
            mensagem: 'Todos os campos são obrigatórios'
        });
    }

    if (tipo !== 'entrada' && tipo !== 'saida') {
        return res.status(400).json({
            mensagem: "O tipo deve ser 'entrada' ou 'saida'"
        });
    }

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        return res.status(400).json({
            mensagem: 'A quantidade deve ser um número inteiro positivo'
        });
    }

    const movimentacao = repository.criar(
        produto,
        tipo,
        quantidade,
        responsavel
    );
    res.status(201).json(movimentacao);
});

app.put('/movimentacoes/:id', (req, res) => {
    const { produto, tipo, quantidade, responsavel } = req.body;
    
    if (!produto || !tipo || !quantidade || !responsavel) {
        return res.status(400).json({
            mensagem: 'Preencha todos os campos obrigatórios'
        });
    }

    if (tipo !== 'entrada' && tipo !== 'saida') {
        return res.status(400).json({
            mensagem: "O tipo deve ser 'entrada' ou 'saida'"
        });
    }

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        return res.status(400).json({
            mensagem: 'A quantidade deve ser um número inteiro positivo'
        });
    }

    const movimentacao = repository.atualizar(
        req.params.id,
        produto,
        tipo,
        quantidade,
        responsavel
    );

    if (!movimentacao) {
        return res.status(404).json({
            mensagem: 'Movimentação não encontrada'
        });
    }

    res.status(200).json(movimentacao);
});

app.delete('/movimentacoes/:id', (req, res) => {
    const deletado = repository.deletar(req.params.id);

    if (!deletado) {
        return res.status(404).json({
            mensagem: 'Movimentação não encontrada'
        });
    }

    res.status(204).send();
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});