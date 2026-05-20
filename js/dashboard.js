async function carregarFrase() {

  try {

    const response = await fetch("https://zenquotes.io/api/random")

    const data = await response.json()

    document.getElementById("quote").innerHTML =
      `"${data[0].q}"`

  } catch (error) {

    document.getElementById("quote").innerHTML =
      "Não foi possível carregar a frase."

  }

}

carregarFrase()

// LINE CHART

const lineCtx = document
  .getElementById("lineChart")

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

})

// PIE CHART

const pieCtx = document
  .getElementById("pieChart")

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

})