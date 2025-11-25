// Seleciona container dos cards
const cardContainer = document.querySelector(".card-container");

// Array que vai receber os dados do JSON
let dados = [];

/* ============================================================
   INICIALIZA A BUSCA
   - Faz fetch do JSON
   - Converte para objeto
   - Renderiza tudo ao carregar
   ============================================================ */
async function iniciarBusca() {
    try {
        const resposta = await fetch("data.json");

        if (!resposta.ok) {
            throw new Error("Erro ao carregar o arquivo JSON.");
        }

        dados = await resposta.json();

        aplicarBusca(); // já inicia filtrando se houver texto digitado

    } catch (erro) {
        console.error("Falha ao buscar dados:", erro);
        cardContainer.innerHTML = `
            <p style="color:#ff6b6b; font-size:1.2rem; text-align:center;">
                Erro ao carregar dados. Verifique o arquivo data.json.
            </p>
        `;
    }
}

/* ============================================================
   APLICA A BUSCA AO DIGITAR OU AO CLICAR EM "BUSCAR"
   ============================================================ */
function aplicarBusca() {
    const termo = document.querySelector("input").value.trim().toLowerCase();

    // Se não houver texto → mostra tudo
    if (termo === "") {
        renderizarCards(dados);
        return;
    }

    // Filtro inteligente
    const filtrados = dados.filter(item =>
        item.nome.toLowerCase().includes(termo) ||
        item.descricao.toLowerCase().includes(termo)
    );

    renderizarCards(filtrados);
}

/* ============================================================
   RENDERIZA OS CARDS
   ============================================================ */
function renderizarCards(lista) {
    cardContainer.innerHTML = ""; // limpa antes de recriar

    // Caso vazio
    if (lista.length === 0) {
        cardContainer.innerHTML = `
            <p style="color:#ccc; font-size:1.2rem; text-align:center; padding:20px;">
                Nenhum resultado encontrado para sua busca...
            </p>
        `;
        return;
    }

    // Renderização dos cards
    lista.forEach(item => {
        const article = document.createElement("article");
        article.classList.add("card");

        article.innerHTML = `
            <h2>${item.nome}</h2>

            <p class="descricao">
                ${item.descricao}
            </p>

            <a href="${item.link}" class="btn" target="_blank">
                Ver mais informações
            </a>
        `;

        cardContainer.appendChild(article);
    });
}

/* ============================================================
   EVENTOS: BUSCA DINÂMICA
   ============================================================ */

// Busca enquanto digita
document.querySelector("input").addEventListener("input", aplicarBusca);

// Busca ao clicar no botão
document.getElementById("botao-busca").addEventListener("click", aplicarBusca);

// Carrega tudo ao abrir o site
window.onload = iniciarBusca;

