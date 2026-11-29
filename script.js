const form = document.getElementById("registrationForm");

const digits = value => value.replace(/\D/g, "");

function setError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  document.getElementById(errorId).textContent = message;
  input.classList.toggle("invalid", Boolean(message));
}

function validCPF(value) {
  const cpf = digits(value);
  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i++) sum += Number(cpf[i]) * (10 - i);
  let first = (sum * 10) % 11;
  if (first === 10) first = 0;
  if (first !== Number(cpf[9])) return false;

  sum = 0;
  for (let i = 0; i < 10; i++) sum += Number(cpf[i]) * (11 - i);
  let second = (sum * 10) % 11;
  if (second === 10) second = 0;
  return second === Number(cpf[10]);
}

function validPhone(value) {
  const phone = digits(value);
  return phone.length === 10 || phone.length === 11;
}

function validBirth(value) {
  if (!value) return false;
  const date = new Date(value + "T00:00:00");
  const today = new Date();
  today.setHours(0,0,0,0);
  return !Number.isNaN(date.getTime()) && date < today;
}

document.getElementById("cpf").addEventListener("input", event => {
  let value = digits(event.target.value).slice(0, 11);
  value = value.replace(/(\d{3})(\d)/, "$1.$2")
               .replace(/(\d{3})(\d)/, "$1.$2")
               .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  event.target.value = value;
});

document.getElementById("phone").addEventListener("input", event => {
  let value = digits(event.target.value).slice(0, 11);
  if (value.length > 10) value = value.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
  else if (value.length > 6) value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
  else if (value.length > 2) value = value.replace(/(\d{2})(\d+)/, "($1) $2");
  event.target.value = value;
});

form.addEventListener("submit", event => {
  event.preventDefault();
  let valid = true;

  const name = document.getElementById("name").value.trim();
  const birth = document.getElementById("birth").value;
  const cpf = document.getElementById("cpf").value;
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value;
  const terms = document.getElementById("terms").checked;

  const checks = [
    ["name", "nameError", name.length >= 3, "Informe seu nome completo."],
    ["birth", "birthError", validBirth(birth), "Informe uma data válida anterior a hoje."],
    ["cpf", "cpfError", validCPF(cpf), "Digite um CPF válido."],
    ["email", "emailError", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email), "Digite um e-mail válido."],
    ["phone", "phoneError", validPhone(phone), "Digite um telefone com DDD (10 ou 11 números)."]
  ];

  checks.forEach(([inputId, errorId, condition, message]) => {
    setError(inputId, errorId, condition ? "" : message);
    if (!condition) valid = false;
  });

  document.getElementById("termsError").textContent = terms ? "" : "É necessário aceitar os termos.";
  if (!terms) valid = false;

  const success = document.getElementById("successMessage");
  if (valid) {
    success.textContent = "Inscrição validada! Seus dados estão preenchidos corretamente.";
    form.querySelector(".btn-primary").textContent = "Inscrição validada";
  } else {
    success.textContent = "";
  }
});

form.addEventListener("reset", () => {
  setTimeout(() => {
    document.querySelectorAll(".error").forEach(item => item.textContent = "");
    document.querySelectorAll(".invalid").forEach(item => item.classList.remove("invalid"));
    document.getElementById("successMessage").textContent = "";
    form.querySelector(".btn-primary").textContent = "Fazer inscrição";
  }, 0);
});
