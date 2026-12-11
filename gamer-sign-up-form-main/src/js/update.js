export function showWarning(input, errField, ok, errText) {
  if (errField.textContent) errField.replaceChildren();

  errField.textContent = errText;
  errField.prepend(generateWarningSign());
  errField.classList.add("warning");
  ok.style.display = "none";
  input.focus();
}

export function normalizeText(errField) {
  errField.classList.remove("warning");
}

function generateWarningSign() {
  const img = document.createElement("img");
  img.src = "./assets/images/icon-alert.svg";
  img.alt = "error";
  return img;
}
