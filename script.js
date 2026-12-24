const tabButtons = document.querySelectorAll(".tab-btn");
const forms = document.querySelectorAll(".doc-form");
const sheets = document.querySelectorAll(".a4-sheet");
const btnPrint = document.getElementById("btnPrint");
const btnClear = document.getElementById("btnClear");
const inputContratoData = document.getElementById("inputContratoData");
const cvPhotoInput = document.getElementById("cvPhotoInput");
const cvPhotoBox = document.getElementById("cvPhotoBox");
const cvPhotoPreview = document.getElementById("cvPhotoPreview");

function formatTodayPtBr() {
  return new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function updateFieldPreview(key, value) {
  const targets = document.querySelectorAll(`[data-target="${key}"]`);
  targets.forEach((el) => {
    const fallback = el.getAttribute("data-default") || "";
    el.textContent = value.trim() ? value : fallback;
  });
}

function syncAllInputs() {
  document.querySelectorAll("[data-bind]").forEach((input) => {
    updateFieldPreview(input.getAttribute("data-bind"), input.value);
  });
}

// Alternar entre Contrato e Currículo
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const doc = btn.getAttribute("data-doc");

    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    forms.forEach((f) => f.classList.toggle("active", f.id === `form-${doc}`));
    sheets.forEach((s) => s.classList.toggle("active", s.id === `preview-${doc}`));
  });
});

// Atualização em tempo real
document.querySelectorAll("[data-bind]").forEach((input) => {
  input.addEventListener("input", () => {
    updateFieldPreview(input.getAttribute("data-bind"), input.value);
  });
});

// Upload de foto 3x4 no currículo
if (cvPhotoInput && cvPhotoBox && cvPhotoPreview) {
  cvPhotoInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) {
      cvPhotoBox.style.display = "none";
      cvPhotoPreview.removeAttribute("src");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      cvPhotoPreview.src = ev.target.result;
      cvPhotoBox.style.display = "block";
    };
    reader.readAsDataURL(file);
  });
}

// Imprimir / Salvar como PDF
if (btnPrint) {
  btnPrint.addEventListener("click", () => {
    window.print();
  });
}

// Limpar apenas o formulário ativo
if (btnClear) {
  btnClear.addEventListener("click", () => {
    const activeForm = document.querySelector(".doc-form.active");
    if (!activeForm) return;
    activeForm.reset();
    if (activeForm.id === "form-contrato" && inputContratoData) {
      inputContratoData.value = formatTodayPtBr();
    }
    if (activeForm.id === "form-curriculo" && cvPhotoBox && cvPhotoPreview) {
      cvPhotoBox.style.display = "none";
      cvPhotoPreview.removeAttribute("src");
    }
    syncAllInputs();
  });
}

// Inicialização
if (inputContratoData) {
  inputContratoData.value = formatTodayPtBr();
}
syncAllInputs();
