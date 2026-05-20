// DADOS DA TABELA

const tabela = document.getElementById("tabelaRegistros");
const form = document.getElementById("registroForm");

const registros = [];

// FORM

form.addEventListener("submit", (e) => {

  e.preventDefault();

  const humor = document.getElementById("humor").value;
  const sono = document.getElementById("sono").value;
  const ansiedade = document.getElementById("ansiedade").value;

  const novoRegistro = {
    humor,
    sono,
    ansiedade
  };

  registros.push(novoRegistro);

  atualizarTabela();

  form.reset();

});

// TABELA

function atualizarTabela() {

  tabela.innerHTML = "";

  registros.forEach((registro) => {

    tabela.innerHTML += `
      <tr>
        <td>${registro.humor}</td>
        <td>${registro.sono}h</td>
        <td>${registro.ansiedade}</td>
      </tr>
    `;

  });

}

// CHART 1 - LINHA

const lineCtx = document.getElementById("lineChart");

new Chart(lineCtx, {
  type: "line",
  data: {
    labels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sab", "Dom"],
    datasets: [{
      label: "Humor",
      data: [6, 7, 5, 8, 9, 7, 10],
      borderWidth: 3,
      tension: 0.3
    }]
  },
  options: {
    responsive: true
  }
});

// CHART 2 - PIZZA
const pieCtx = document.getElementById("pieChart");

new Chart(pieCtx, {
  type: "pie",
  data: {
    labels: ["Feliz", "Ansioso", "Neutro"],
    datasets: [{
      data: [45, 30, 25]
    }]
  }
});

// API DO CLIMA
async function carregarClima() {

  try {

    // Exemplo usando Recife
    const response = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=-8.05&longitude=-34.88&current_weather=true"
    );

    const data = await response.json();

    document.getElementById("weather").innerText =
      `${data.current_weather.temperature}°C`;

  } catch (error) {

    document.getElementById("weather").innerText =
      "Erro ao carregar clima";

  }

}

carregarClima();