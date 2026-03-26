const form = document.getElementById("leadForm");
const formMessage = document.getElementById("formMessage");
const WHATSAPP_NUMBER = "5500000000000";

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const nome = String(data.get("nome") || "");
  const telefone = String(data.get("telefone") || "");
  const mensagem = String(data.get("mensagem") || "");

  const text = [
    "Olá, Forte Engenharia. Vim pelo site e quero conversar sobre um projeto.",
    "",
    `Nome: ${nome}`,
    `Telefone: ${telefone}`,
    `Resumo: ${mensagem}`,
  ].join("\n");

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  formMessage.textContent = "Mensagem preparada no WhatsApp.";
  form.reset();
});
