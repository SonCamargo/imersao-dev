const cardContainer = document.querySelector('.card-container');
const searchInput = document.querySelector('.search-container input');
let dadosOriginais = [];

async function carregarDados() {
    try {
        const response = await fetch('data.json');
        if (!response.ok) {
            throw new Error('Erro ao carregar os dados: ' + response.statusText);
        }
        dadosOriginais = await response.json();
        // Ordena os dados em ordem alfabética pelo nome
        dadosOriginais.sort((a, b) => a.nome.localeCompare(b.nome));
        exibirResultados(dadosOriginais);
    } catch (error) {
        console.error('Falha na requisição:', error);
        cardContainer.innerHTML = '<p>Não foi possível carregar os desenhos. Tente novamente mais tarde.</p>';
    }
}

function exibirResultados(dados) {
    cardContainer.innerHTML = ''; 

    if (dados.length === 0) {
        cardContainer.innerHTML = '<p>Nenhum desenho encontrado com esse nome.</p>';
        return;
    }

    dados.forEach(item => {
        const card = document.createElement('article');
        card.className = 'card';

        card.innerHTML = `
            <img src="${item.imagem}" alt="Logo do desenho ${item.nome}" class="card-image">
            <div class="card-content">
                <h2>${item.nome}</h2>
                <p>${item.descricao}</p>
                <p><strong>Ano de lançamento:</strong> ${item.ano}</p>
                <a href="${item.link}" target="_blank">Saiba mais</a>
            </div>
        `;
        cardContainer.appendChild(card);
    });
}

function iniciarBusca() {
    const termoBusca = searchInput.value.toLowerCase();
    const resultadosFiltrados = dadosOriginais.filter(item => 
        item.nome.toLowerCase().includes(termoBusca)
    );
    exibirResultados(resultadosFiltrados);
}

function filtrarPorLetra(letra, event) {
    // Impede o comportamento padrão do link (que é recarregar a página)
    if (event) {
        event.preventDefault();
    }

    // Gerencia a classe 'active' para o feedback visual
    const links = document.querySelectorAll('.az-links li a');
    links.forEach(link => link.classList.remove('active')); // Remove de todos
    if (event) {
        event.currentTarget.classList.add('active'); // Adiciona apenas no clicado
    }

    let resultadosFiltrados;

    if (letra === 'Todos') {
        // Se for 'Todos', exibe a lista original completa
        resultadosFiltrados = dadosOriginais;
    } else {
        // Filtra os desenhos cuja primeira letra do nome corresponde à letra clicada
        resultadosFiltrados = dadosOriginais.filter(item => 
            item.nome.toLowerCase().startsWith(letra.toLowerCase())
        );
    }
    exibirResultados(resultadosFiltrados);
}

document.addEventListener('DOMContentLoaded', carregarDados);