const telaForm      = document.getElementById("screen-form");
const telaResultado = document.getElementById("screen-result");
const dadosBg       = document.getElementById("dados-bg");
const numerosGrid   = document.getElementById("grid-number");

// ========================
// SORTEAR
// ========================

function sortear() {
    const quantidade = parseInt(document.getElementById("quantidade").value) || 2;
    const de         = parseInt(document.getElementById("de").value);
    const ate        = parseInt(document.getElementById("ate").value);
    const naoRepetir = document.getElementById("repetir").checked;
    const resultEl   = document.getElementById("result");

    // Validações
    if (isNaN(de) || isNaN(ate)) {
        mostrarErro(resultEl, "Preencha os campos!");
        return;
    }
    if (de >= ate) {
        mostrarErro(resultEl, "Intervalo inválido!");
        return;
    }
    if (quantidade < 1) {
        mostrarErro(resultEl, "Quantidade inválida!");
        return;
    }

    const totalDisponiveis = ate - de + 1;
    if (naoRepetir && quantidade > totalDisponiveis) {
        mostrarErro(resultEl, `Máximo: ${totalDisponiveis} sem repetição`);
        return;
    }

    const sorteados = gerarNumeros(quantidade, de, ate, naoRepetir);

    irParaResultado(sorteados);
}

// ========================
// GERAR NÚMEROS
// ========================

function gerarNumeros(quantidade, de, ate, naoRepetir) {
    const sorteados = [];
    const usados    = new Set();

    while (sorteados.length < quantidade) {
        const num = Math.floor(Math.random() * (ate - de + 1)) + de;
        if (!naoRepetir || !usados.has(num)) {
            sorteados.push(num);
            usados.add(num);
        }
    }
    return sorteados;
}

// ========================
// TRANSIÇÃO: FORM → RESULTADO
// ========================

function irParaResultado(sorteados) {
    // 1. Sai o formulário
    telaForm.classList.add("saindo");

    setTimeout(() => {
        telaForm.style.display = "none";
        telaForm.classList.remove("saindo");

        // 2. Prepara e mostra a tela de resultado
        prepararResultado(sorteados);
        telaResultado.style.display = "block";

        // Força reflow para a transição funcionar
        void telaResultado.offsetWidth;
        telaResultado.classList.add("visivel");

        // 3. Anima os cards um por um
        animarCards();
    }, 400);
}

// ========================
// TRANSIÇÃO: RESULTADO → FORM
// ========================

function voltarFormulario() {
    telaResultado.classList.remove("visivel");

    setTimeout(() => {
        telaResultado.style.display = "none";
        pararDados();

        telaForm.style.display = "block";
        void telaForm.offsetWidth;
    }, 400);
}

// ========================
// PREPARAR TELA DE RESULTADO
// ========================

function prepararResultado(sorteados) {
    // Limpa
    numerosGrid.innerHTML = "";

    // Cria um card para cada número (oculto inicialmente)
    sorteados.forEach(num => {
        const card = document.createElement("div");
        card.classList.add("numero-card");
        card.textContent = num;
        numerosGrid.appendChild(card);
    });

    // Inicia os dados girando no fundo
    criarDados();
}

// ========================
// ANIMAR CARDS UM POR UM
// ========================

function animarCards() {
    const cards = document.querySelectorAll(".numero-card");
    cards.forEach((card, i) => {
        setTimeout(() => {
            card.classList.add("visivel");
        }, i * 180);
    });
}

// ========================
// DADOS GIRANDO NO FUNDO
// ========================

function criarDados() {
    dadosBg.innerHTML = "";

    const quantidade = 12;

    for (let i = 0; i < quantidade; i++) {
        const dado = document.createElement("div");
        dado.classList.add("dado-flutuante");

        // Posição aleatória
        dado.style.left   = Math.random() * 100 + "%";
        dado.style.top    = Math.random() * 100 + "%";

        // Tamanho variado
        const size = 32 + Math.random() * 40;
        dado.style.width  = size + "px";
        dado.style.height = size + "px";

        // Velocidade e delay aleatórios
        const duracao = 3 + Math.random() * 5;
        const delay   = Math.random() * 3;
        dado.style.animationDuration = duracao + "s";
        dado.style.animationDelay   = "-" + delay + "s";

        // Opacidade variada
        dado.style.opacity = 0.1 + Math.random() * 0.3;

        dadosBg.appendChild(dado);
    }
}

function pararDados() {
    dadosBg.innerHTML = "";
}

// ========================
// MOSTRAR ERRO (tela form)
// ========================

function mostrarErro(el, msg) {
    el.classList.remove("animation");
    el.style.fontSize = "14px";
    el.style.color    = "#ff6b6b";
    el.textContent    = msg;

    setTimeout(() => {
        el.style.fontSize = "";
        el.style.color    = "";
        el.textContent    = "";
    }, 2500);
}