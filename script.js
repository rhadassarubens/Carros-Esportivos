

// 1. Seleciona todos os cards dos carros
const cards = document.querySelectorAll('.carro');

// 2. Verifica se o dispositivo utiliza mouse
const computador = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// 3. Efeito 3D dos cards no computador
if (computador) {

    cards.forEach(card => {

        card.addEventListener('mousemove', (evento) => {

            const rect = card.getBoundingClientRect();

            // Calcula a posição do mouse dentro do card
            const x = evento.clientX - rect.left - rect.width / 2;
            const y = evento.clientY - rect.top - rect.height / 2;

            // Calcula a inclinação do card
            const grausX = -(y / rect.height) * 10;
            const grausY = (x / rect.width) * 10;

            // Aplica o efeito 3D
            card.style.transform =
                `perspective(1000px) rotateX(${grausX}deg) rotateY(${grausY}deg) scale(1.03)`;

        });

        // Retorna o card à posição original
        card.addEventListener('mouseleave', () => {

            card.style.transform =
                'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';

        });

    });

}

// 4. Seleciona o formulário de contato
const formulario = document.querySelector('#formContato');

if (formulario) {

    formulario.addEventListener('submit', (evento) => {

        // Impede o recarregamento da página
        evento.preventDefault();

        // Mostra a confirmação
        let resposta = document.querySelector('#respostaFormulario');

        if (!resposta) {
            resposta = document.createElement('p');
            resposta.id = 'respostaFormulario';
            formulario.appendChild(resposta);
        }

        resposta.textContent = 'Mensagem registrada! Obrigado por entrar em contato com o Rubens X Cars.';

        resposta.classList.add('mensagem-sucesso');

        // Limpa os campos
        formulario.reset();

    });

}
// MENU SUSPENSO

function abrirMenu() {
    const menu = document.getElementById("menuCarros");
    menu.classList.toggle("aberto");
}


// PESQUISA DE CARROS

function pesquisarCarro() {

    const pesquisa = document.getElementById("pesquisaCarro")
        .value.toLowerCase().trim();

    const listaCarros = document.querySelectorAll(".carro");

    let encontrados = 0;

    listaCarros.forEach(function(carro) {

        const nome = carro.querySelector("h2")
            .textContent.toLowerCase();

        if (nome.includes(pesquisa)) {
            carro.hidden = false;
            encontrados++;
        } else {
            carro.hidden = true;
        }

    });

    document.getElementById("semResultado").hidden =
        encontrados !== 0;
}


// MODO CLARO E ESCURO

function mudarTema() {

    document.body.classList.toggle("escuro");

    if (document.body.classList.contains("escuro")) {

        localStorage.setItem("tema", "escuro");

    } else {

        localStorage.setItem("tema", "claro");

    }
}

if (localStorage.getItem("tema") === "escuro") {
    document.body.classList.add("escuro");
}


// DADOS DOS CARROS

const dadosCarros = {

    ferrari: {
        nome: "Ferrari 488",
        motor: "V8 3.9 Biturbo",
        potencia: "670 cv",
        velocidade: "330 km/h",
        aceleracao: "3,0 segundos"
    },

    porsche: {
        nome: "Porsche 911 Turbo",
        motor: "Boxer 6 cilindros",
        potencia: "580 cv",
        velocidade: "320 km/h",
        aceleracao: "2,7 segundos"
    },

    lamborghini: {
        nome: "Lamborghini Aventador",
        motor: "V12 6.5",
        potencia: "770 cv",
        velocidade: "350 km/h",
        aceleracao: "2,9 segundos"
    },

    bugatti: {
        nome: "Bugatti Chiron",
        motor: "W16 8.0",
        potencia: "1500 cv",
        velocidade: "420 km/h",
        aceleracao: "2,4 segundos"
    }

};


// COMPARADOR DE CARROS

function compararCarros() {

    const escolha1 = document.getElementById("carro1").value;
    const escolha2 = document.getElementById("carro2").value;

    const resultado = document.getElementById("resultadoComparacao");

    if (escolha1 === escolha2) {

        resultado.textContent = "Escolha dois carros diferentes!";
        return;

    }

    const primeiro = dadosCarros[escolha1];
    const segundo = dadosCarros[escolha2];

    resultado.innerHTML = `
        <table>
            <tr>
                <th>Informações</th>
                <th>${primeiro.nome}</th>
                <th>${segundo.nome}</th>
            </tr>

            <tr>
                <td>Motor</td>
                <td>${primeiro.motor}</td>
                <td>${segundo.motor}</td>
            </tr>

            <tr>
                <td>Potência</td>
                <td>${primeiro.potencia}</td>
                <td>${segundo.potencia}</td>
            </tr>

            <tr>
                <td>Velocidade</td>
                <td>${primeiro.velocidade}</td>
                <td>${segundo.velocidade}</td>
            </tr>

            <tr>
                <td>0-100 km/h</td>
                <td>${primeiro.aceleracao}</td>
                <td>${segundo.aceleracao}</td>
            </tr>
        </table>
    `;

}


// QUIZ AUTOMOBILÍSTICO

function corrigirQuiz() {

    const respostas = ["b", "a", "c", "b", "a"];

    let pontos = 0;

    for (let i = 0; i < respostas.length; i++) {

        const marcada = document.querySelector(
            'input[name="q' + (i + 1) + '"]:checked'
        );

        if (!marcada) {

            document.getElementById("resultadoQuiz")
                .textContent = "Responda todas as perguntas!";

            return;

        }

        if (marcada.value === respostas[i]) {
            pontos++;
        }

    }

    let mensagem = "";

    if (pontos === 5) {

        mensagem = "Parabéns! Você é especialista em carros!";

    } else if (pontos >= 3) {

        mensagem = "Muito bem! Você conhece bastante sobre carros.";

    } else {

        mensagem = "Continue explorando o Rubens X Cars!";

    }

    document.getElementById("resultadoQuiz").textContent =
        "Você acertou " + pontos + " de 5! " + mensagem;

    }
