const lista = document.getElementById("listaRelatos")

const relatos = []

function renderizarRelatos() {

  lista.innerHTML = ""

  relatos.forEach((relato, index) => {

    lista.innerHTML += `

      <div class="bg-slate-900 p-5 rounded-2xl">

        <div class="flex justify-between">

          <div>

            <h2 class="text-2xl font-bold">
              ${relato.titulo}
            </h2>

            <p class="text-slate-400 mt-2">
              ${relato.descricao}
            </p>

          </div>

          <button
            onclick="deletarRelato(${index})"
            class="bg-red-500 px-4 py-2 rounded-xl"
          >
            Excluir
          </button>

        </div>

      </div>

    `

  })

}

document
  .getElementById("relatoForm")
  .addEventListener("submit", (e) => {

    e.preventDefault()

    const titulo =
      document.getElementById("titulo").value

    const descricao =
      document.getElementById("descricao").value

    relatos.push({
      titulo,
      descricao
    })

    renderizarRelatos()

  })

function deletarRelato(index) {

  relatos.splice(index, 1)

  renderizarRelatos()

}