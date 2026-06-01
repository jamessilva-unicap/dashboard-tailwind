const APP_ID = window.env?.BACK4APP_APP_ID || "";
const REST_KEY = window.env?.BACK4APP_REST_KEY || "";

const HEADERS = {
    "X-Parse-Application-Id": APP_ID,
    "X-Parse-REST-API-Key": REST_KEY,
    "Content-Type": "application/json"
};

const URL_API = "https://parseapi.back4app.com/classes/Relato";
const lista = document.getElementById("listaRelatos");
const feedback = document.getElementById("feedbackMessage");
const btnForm = document.getElementById("btnForm");
const btnCancelar = document.getElementById("btnCancelar");
const tituloInput = document.getElementById("titulo");
const descricaoInput = document.getElementById("descricao");

let relatosLocais = [];
let idRelatoEmEdicao = null;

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
        
        relatosLocais = data.results || [];
        lista.innerHTML = "";

        if (relatosLocais.length === 0) {
            lista.innerHTML = "<p class='text-slate-400 text-center'>Nenhum relato encontrado.</p>";
            return;
        }

        relatosLocais.forEach((relato) => {
            lista.innerHTML += `
              <div class="bg-slate-900 p-5 rounded-2xl">
                <div class="flex justify-between items-start">
                  <div>
                    <h2 class="text-2xl font-bold">${relato.titulo}</h2>
                    <p class="text-slate-400 mt-2">${relato.descricao}</p>
                  </div>
                  <div class="flex gap-2">
                    <button
                      onclick="prepararEdicao('${relato.objectId}')"
                      class="bg-amber-500 hover:bg-amber-600 transition-all px-4 py-2 rounded-xl text-sm font-semibold"
                    >
                      Editar
                    </button>
                    <button
                      onclick="deletarRelato('${relato.objectId}')"
                      class="bg-red-500 hover:bg-red-600 transition-all px-4 py-2 rounded-xl text-sm font-semibold"
                    >
                      Excluir
                    </button>
                  </div>
                </div>
              </div>
            `;
        });
    } catch (error) {
        console.error("Erro ao carregar relatos:", error);
    }
}

function prepararEdicao(objectId) {
    const relato = relatosLocais.find(r => r.objectId === objectId);
    if (!relato) return;

    idRelatoEmEdicao = objectId;
    tituloInput.value = relato.titulo;
    descricaoInput.value = relato.descricao;

    btnForm.innerText = "Atualizar Relato";
    btnForm.classList.remove("bg-violet-600", "hover:bg-violet-700");
    btnForm.classList.add("bg-amber-500", "hover:bg-amber-600");
    btnCancelar.classList.remove("hidden");
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetarFormulario() {
    idRelatoEmEdicao = null;
    tituloInput.value = "";
    descricaoInput.value = "";
    btnForm.innerText = "Salvar";
    btnForm.classList.remove("bg-amber-500", "hover:bg-amber-600");
    btnForm.classList.add("bg-violet-600", "hover:bg-violet-700");
    btnCancelar.classList.add("hidden");
}

btnCancelar.addEventListener("click", resetarFormulario);

document.getElementById("relatoForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const dadosRelato = {
        titulo: tituloInput.value,
        descricao: descricaoInput.value
    };

    const urlFinal = idRelatoEmEdicao ? `${URL_API}/${idRelatoEmEdicao}` : URL_API;
    const metodo = idRelatoEmEdicao ? "PUT" : "POST";

    try {
        const response = await fetch(urlFinal, {
            method: metodo,
            headers: HEADERS,
            body: JSON.stringify(dadosRelato)
        });

        if (response.ok) {
            const mensagemSucesso = idRelatoEmEdicao ? "Relato atualizado com sucesso!" : "Relato enviado com sucesso!";
            resetarFormulario();
            carregarRelatos();
            mostrarFeedback(mensagemSucesso, true);
        } else {
            mostrarFeedback("Erro ao salvar o relato no servidor.", false);
        }
    } catch (error) {
        console.error("Erro na operação:", error);
        mostrarFeedback("Erro de conexão com o servidor.", false);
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
            if (idRelatoEmEdicao === objectId) resetarFormulario();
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