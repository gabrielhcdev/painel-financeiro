const ctx = document.getElementById("grafico");

const form = document.getElementById("form");

const valorInput = document.getElementById("valor");
const tipoInput = document.getElementById("tipo");
const mesInput = document.getElementById("mes");

const quantidade = document.getElementById("quantidade");
const gastos = document.getElementById("gastos");
const lucro = document.getElementById("lucro");

const historico = document.getElementById("historico");

let movimentacoes =
JSON.parse(localStorage.getItem("movimentacoes")) || [];

const grafico = new Chart(ctx, {

    type: "bar",

    data: {
        labels: ["Vendas", "Gastos", "Lucro"],

        datasets: [{
            label: "Resumo Financeiro",

            data: [0, 0, 0],

            borderWidth: 1
        }]
    },

    options: {
        responsive: true
    }

});

form.addEventListener("submit", function(event){

    event.preventDefault();

    const valor = Number(valorInput.value);
    const tipo = tipoInput.value;
    const mes = mesInput.value;

    if(!mes){

        alert("Selecione um mês");
        return;

    }

    if(valor <= 0){

        alert("Digite um valor válido");
        return;

    }

    movimentacoes.push({
        valor: valor,
        tipo: tipo,
        mes: mes
    });

    localStorage.setItem(
        "movimentacoes",
        JSON.stringify(movimentacoes)
    );

    atualizarResumo();

    valorInput.value = "";

});

mesInput.addEventListener("change", atualizarResumo);

function atualizarResumo(){

    const mesSelecionado = mesInput.value;

    let totalVendas = 0;
    let totalGastos = 0;
    let quantidadeVendas = 0;

    historico.innerHTML = "";

    const movimentacoesMes = movimentacoes.filter(function(item){

        return item.mes === mesSelecionado;

    });

    movimentacoesMes.forEach(function(item){

        if(item.tipo === "venda"){

            totalVendas += item.valor;
            quantidadeVendas++;

        } else {

            totalGastos += item.valor;

        }

        const itemHistorico =
        document.createElement("div");

        itemHistorico.style.display = "flex";
        itemHistorico.style.justifyContent =
        "space-between";

        itemHistorico.style.alignItems = "center";

        itemHistorico.style.marginBottom = "10px";

        const texto = document.createElement("span");

        texto.textContent =
        `${item.tipo.toUpperCase()} - R$ ${item.valor.toFixed(2)}`;

        const botaoExcluir =
        document.createElement("button");

        botaoExcluir.textContent = "Excluir";

        botaoExcluir.addEventListener("click",
        function(){

            const indice =
            movimentacoes.indexOf(item);

            movimentacoes.splice(indice, 1);

            localStorage.setItem(
                "movimentacoes",
                JSON.stringify(movimentacoes)
            );

            atualizarResumo();

        });

        itemHistorico.appendChild(texto);
        itemHistorico.appendChild(botaoExcluir);

        historico.appendChild(itemHistorico);

    });

    const lucroTotal =
    totalVendas - totalGastos;

    quantidade.textContent =
    quantidadeVendas;

    gastos.textContent =
    totalGastos.toFixed(2);

    lucro.textContent =
    lucroTotal.toFixed(2);

    grafico.data.datasets[0].data = [
        totalVendas,
        totalGastos,
        lucroTotal
    ];

    grafico.update();

}

atualizarResumo();