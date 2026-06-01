const APP_ID = process.env.BACK4APP_APP_ID;
const REST_KEY = process.env.BACK4APP_REST_KEY;

const HEADERS = {
    "X-Parse-Application-Id": APP_ID,
    "X-Parse-REST-API-Key": REST_KEY
};

async function carregarFrase() {
  try {
    const response = await fetch("https://zenquotes.io/api/random");
    const data = await response.json();
    document.getElementById("quote").innerHTML = `"${data[0].q}"`;
  } catch (error) {
    document.getElementById("quote").innerHTML = "Não foi possível carregar a frase.";
  }
}

async function atualizarDados() {
  try {
    const response = await fetch("https://parseapi.back4app.com/classes/Relato", {
        method: "GET",
        headers: HEADERS
    });
    const data = await response.json();
    const totalRelatos = data.results ? data.results.length : 0;

    const cards = document.querySelectorAll("section h3");
    if(cards.length >= 2) {
        cards[1].innerText = totalRelatos; 
    }
  } catch (error) {
    console.error(error);
  }
}

carregarFrase();
atualizarDados();

const lineCtx = document.getElementById("lineChart");

new Chart(lineCtx, {
  type: "line",
  data: {
    labels: [
      "Seg",
      "Ter",
      "Qua",
      "Qui",
      "Sex",
      "Sab",
      "Dom"
    ],
    datasets: [{
      label: "Humor",
      data: [5, 6, 7, 5, 8, 9, 7],
      borderWidth: 3
    }]
  }
});

const pieCtx = document.getElementById("pieChart");

new Chart(pieCtx, {
  type: "pie",
  data: {
    labels: [
      "Feliz",
      "Ansioso",
      "Calmo",
      "Triste"
    ],
    datasets: [{
      data: [40, 25, 20, 15]
    }]
  }
});