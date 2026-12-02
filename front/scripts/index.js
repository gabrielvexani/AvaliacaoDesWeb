const API_URL = 'http://localhost:3000/movimentacoes';

const formulario = document.querySelector('#form-movimentacao');
const lista = document.querySelector('#lista-movimentacoes');
const mensagem = document.querySelector('#mensagem');

async function lerResposta(resposta) {
    if (resposta.status === 204) {
        return null;
    }

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(dados.mensagem || `Erro HTTP ${resposta.status}`);
    }

    return dados;
}

function mostrarMensagem(texto) {
    mensagem.textContent = texto;
}

function adicionarCelula(linha, valor) {
    const celula = document.createElement('td');
    celula.textContent = valor;
    linha.appendChild(celula);
}

function renderizarMovimentacoes(movimentacoes) {
    lista.replaceChildren();

    if (movimentacoes.length === 0) {
        const linha = document.createElement('tr');
        const celula = document.createElement('td');
        celula.colSpan = 6;
        celula.textContent = 'Nenhuma movimentação cadastrada.';
        linha.appendChild(celula);
        lista.appendChild(linha);
        return;
    }

    movimentacoes.forEach(movimentacao => {
        const linha = document.createElement('tr');

        adicionarCelula(linha, String(movimentacao.id));
        adicionarCelula(linha, movimentacao.produto);
        adicionarCelula(
            linha,
            movimentacao.tipo === 'entrada' ? 'Entrada' : 'Saída'
        );
        adicionarCelula(linha, String(movimentacao.quantidade));
        adicionarCelula(linha, movimentacao.responsavel);

        const celulaAcoes = document.createElement('td');
        const botaoExcluir = document.createElement('button');
        botaoExcluir.type = 'button';
        botaoExcluir.textContent = 'Excluir';
        botaoExcluir.addEventListener('click', () => {
            excluirMovimentacao(movimentacao.id);
        });
        celulaAcoes.appendChild(botaoExcluir);
        linha.appendChild(celulaAcoes);

        lista.appendChild(linha);
    });
}

async function carregarMovimentacoes() {
    try {
        const resposta = await fetch(API_URL);
        const movimentacoes = await lerResposta(resposta);
        renderizarMovimentacoes(movimentacoes);
    } catch (erro) {
        console.error('Erro ao carregar movimentações:', erro);
        mostrarMensagem(`Não foi possível carregar: ${erro.message}`);
    }
}

async function cadastrarMovimentacao(evento) {
    evento.preventDefault();

    const dados = Object.fromEntries(new FormData(formulario));
    dados.quantidade = Number(dados.quantidade);

    try {
        const resposta = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        });

        await lerResposta(resposta);
        formulario.reset();
        mostrarMensagem('Movimentação cadastrada com sucesso.');
        await carregarMovimentacoes();
    } catch (erro) {
        console.error('Erro ao cadastrar movimentação:', erro);
        mostrarMensagem(`Não foi possível cadastrar: ${erro.message}`);
    }
}

async function excluirMovimentacao(id) {
    if (!window.confirm('Deseja excluir esta movimentação?')) {
        return;
    }

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        await lerResposta(resposta);
        mostrarMensagem('Movimentação excluída com sucesso.');
        await carregarMovimentacoes();
    } catch (erro) {
        console.error('Erro ao excluir movimentação:', erro);
        mostrarMensagem(`Não foi possível excluir: ${erro.message}`);
    }
}

formulario.addEventListener('submit', cadastrarMovimentacao);
carregarMovimentacoes();