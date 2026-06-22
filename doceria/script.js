const numeroWhatsApp = "5511999999999";

function abrirWhatsApp(mensagem) {
  const link = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
  window.open(link, "_blank");
}

document.getElementById("btn-whatsapp").addEventListener("click", () => {
  abrirWhatsApp("Olá! Quero fazer uma encomenda na Doce Encanto.");
});

document.getElementById("btn-whatsapp-2").addEventListener("click", () => {
  abrirWhatsApp("Olá! Vim pelo site e gostaria de fazer um pedido.");
});

document.getElementById("btn-combo").addEventListener("click", () => {
  abrirWhatsApp("Olá! Tenho interesse na caixa presente com doces variados.");
});