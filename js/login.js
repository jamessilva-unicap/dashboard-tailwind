const formLogin = document.getElementById("loginForm");

// Adiciona um "escutador" para quando o usuário tentar enviar o formulário
formLogin.addEventListener("submit", (e) => {
  
  // Impede que a página recarregue (comportamento padrão do HTML)
  e.preventDefault();

  // Redireciona o usuário para a página do Dashboard
  window.location.href = "dashboard.html";
});