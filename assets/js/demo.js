/* Demonstração: validação local e abertura do atendimento no WhatsApp. */
(() => {
  "use strict";
  const dialog = document.getElementById("demoModalOverlay");
  const form = document.getElementById("demoForm");
  const phone = document.getElementById("demoWhats");
  const name = document.getElementById("demoName");
  const gym = document.getElementById("demoAcademia");
  const close = document.getElementById("demoModalClose");
  if (!dialog || !form || !phone || !name || !gym || !close ||
      typeof dialog.showModal !== "function") return;

  // Configuração pública; não contém senha, token ou segredo.
  const companyPhone = "5547991377833";
  const digits = value => value.replace(/\D/g, "");
  const localPhone = value => {
    const number = digits(value);
    return number.length > 11 && number.startsWith("55") ? number.slice(2) : number;
  };

  document.querySelectorAll(".js-open-demo-modal").forEach(trigger => {
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-controls", dialog.id);
    trigger.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      dialog.showModal();
      document.body.classList.add("dialog-open");
      name.focus();
    });
  });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));

  [name, gym, phone].forEach(field => field.addEventListener("input", () => field.setCustomValidity("")));
  phone.addEventListener("input", () => {
    const number = localPhone(phone.value).slice(0, 11);
    if (!number) return;
    const middleEnd = number.length === 11 ? 7 : 6;
    phone.value = number.length < 3 ? "(" + number :
      "(" + number.slice(0, 2) + ") " + number.slice(2, middleEnd) +
      (number.length > middleEnd ? "-" + number.slice(middleEnd) : "");
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    name.setCustomValidity(name.value.trim() ? "" : "Informe seu nome.");
    gym.setCustomValidity(gym.value.trim() ? "" : "Informe o nome da academia.");
    phone.setCustomValidity(/^\d{10,11}$/.test(localPhone(phone.value)) ? "" : "Informe um telefone com DDD e 10 ou 11 dígitos.");
    if (!form.reportValidity()) return;
    const message = [
      "Olá! Gostaria de agendar uma demonstração da GYM CONNECT.", "",
      "*Nome:* " + name.value.trim(),
      "*Academia:* " + gym.value.trim(),
      "*WhatsApp:* " + phone.value.trim(), "", "Aguardo o contato da equipe!"
    ].join("\n");
    // A mensagem é apenas preenchida; o visitante confirma o envio no WhatsApp.
    window.location.assign("https://wa.me/" + companyPhone + "?text=" + encodeURIComponent(message));
  });
})();
