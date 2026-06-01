const APP_ID = process.env.BACK4APP_APP_ID;
const REST_KEY = process.env.BACK4APP_REST_KEY;

const HEADERS = {
    "X-Parse-Application-Id": APP_ID,
    "X-Parse-REST-API-Key": REST_KEY,
    "Content-Type": "application/json"
};

const URL_API = "https://parseapi.back4app.com/classes/Relato";

const lista = document.getElementById("listaRelatos")

const relatos = []

function renderizarRelatos() {
  try {
    const response = await fetch(URL_API, { method: "GET", headers: HEADERS });
    const data = await response.json();

    const relatos = data.results || [];
    lista.innerHTML = "";

    if (relatos.length === 0) {
      lista.innerHTML = "<p class='text-slate-400 text-center'>Nenhum relato encontrado.</p>";
      return;
    }

    relatos.forEach((relato) => {
      lista.innerHTML += ` 
              <div class="bg-slate-900 p-5 rounded-2xl">
                <div class="flex justify-between items-start">
                  <div>
                    <h2 class="text-2xl font-bold">${relato.titulo}</h2>
                    <p class="text-slate-400 mt-2">${relato.descricao}</p>
                  </div>
                  <button
                    onclick="deletarRelato('${relato.objectId}')"
                    class="bg-red-500 hover:bg-red-600 transition-all px-4 py-2 rounded-xl text-sm font-semibold"
                  >
                    Excluir
                  </button>
                </div>
              </div>
            `;
    });
  } catch (error) {
    console.error("Erro ao carregar relatos:", error);
  }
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
const APP_ID = process.env.BACK4APP_APP_ID;
const REST_KEY = process.env.BACK4APP_REST_KEY;

const HEADERS = {
    "X-Parse-Application-Id": APP_ID,
    "X-Parse-REST-API-Key": REST_KEY,
    "Content-Type": "application/json"
};

const URL_API = "https://parseapi.back4app.com/classes/Relato";
const lista = document.getElementById("listaRelatos");
const feedback = document.getElementById("feedbackMessage");

function mostrarFeedback(mensagem, sucesso) {
    feedback.innerText = mensagem;
    feedback.classList.remove("hidden", "bg-green-600", "bg-red-600");
    feedback.classList.add(sucesso ? "bg-green-600" : "bg-red-600");
    
    setTimeout(() => {
        feedback.classList.add("hidden");
    }, 3000);
}

async function carregarRelatos() {
    try {
        const response = await fetch(URL_API, { method: "GET", headers: HEADERS });
        const data = await response.json();
        
        const relatos = data.results || [];
        lista.innerHTML = "";

        if (relatos.length === 0) {
            lista.innerHTML = "<p class='text-slate-400 text-center'>Nenhum relato encontrado.</p>";
            return;
        }

        relatos.forEach((relato) => {
            lista.innerHTML += `
              <div class="bg-slate-900 p-5 rounded-2xl">
                <div class="flex justify-between items-start">
                  <div>
                    <h2 class="text-2xl font-bold">${relato.titulo}</h2>
                    <p class="text-slate-400 mt-2">${relato.descricao}</p>
                  </div>
                  <button
                    onclick="deletarRelato('${relato.objectId}')"
                    class="bg-red-500 hover:bg-red-600 transition-all px-4 py-2 rounded-xl text-sm font-semibold"
                  >
                    Excluir
                  </button>
                </div>
              </div>
            `;
        });
    } catch (error) {
        console.error("Erro ao carregar relatos:", error);
    }
}

document.getElementById("relatoForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const tituloInput = document.getElementById("titulo");
    const descricaoInput = document.getElementById("descricao");

    const novoRelato = {
        titulo: tituloInput.value,
        descricao: descricaoInput.value
    };

    try {
        const response = await fetch(URL_API, {
            method: "POST",
            headers: HEADERS,
            body: JSON.stringify(novoRelato)
        });

        if (response.ok) {
            tituloInput.value = "";
            descricaoInput.value = "";
            carregarRelatos();
            mostrarFeedback("Relato enviado com sucesso!", true);
        } else {
            mostrarFeedback("Erro ao salvar o relato no servidor.", false);
        }
    } catch (error) {
        console.error("Erro ao criar relato:", error);
        mostrarFeedback("Erro de conexão ao enviar o relato.", false);
    }
});

async function deletarRelato(objectId) {
    if (!confirm("Tem certeza que deseja excluir este relato?")) return;

    try {
        const response = await fetch(`${URL_API}/${objectId}`, {
            method: "DELETE",
            headers: HEADERS
        });

        if (response.ok) {
            carregarRelatos();
            mostrarFeedback("Relato excluído com sucesso!", true);
        } else {
            mostrarFeedback("Erro ao excluir o relato.", false);
        }
    } catch (error) {
        console.error("Erro ao deletar relato:", error);
        mostrarFeedback("Erro de conexão ao excluir o relato.", false);
    }
}

carregarRelatos();