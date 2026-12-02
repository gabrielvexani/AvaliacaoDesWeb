let movimentacoes = [];
let proximoId = 1;

function listar() {
    return movimentacoes;
}

function buscar(id) {
    const idNumerico = Number(id);

    if (!Number.isInteger(idNumerico)) {
        return undefined;
    }

    return movimentacoes.find(movimentacao => movimentacao.id === idNumerico);
}

function criar(produto, tipo, quantidade, responsavel) {
    const movimentacao = {
        id: proximoId++,
        produto,
        tipo,
        quantidade,
        responsavel
    };

    movimentacoes.push(movimentacao);

    return movimentacao;
}

function atualizar(id, produto, tipo, quantidade, responsavel) {
    const movimentacao = buscar(id);

    if (!movimentacao) {
        return null;
    }

    movimentacao.produto = produto;
    movimentacao.tipo = tipo;
    movimentacao.quantidade = quantidade;
    movimentacao.responsavel = responsavel;

    return movimentacao;
}

function deletar(id) {
    const movimentacao = buscar(id);

    if (!movimentacao) {
        return false;
    }

    const indice = movimentacoes.findIndex(m => m.id === movimentacao.id);
    movimentacoes.splice(indice, 1);

    return true;
}

module.exports = {
    listar,
    buscar,
    criar,
    atualizar,
    deletar
};