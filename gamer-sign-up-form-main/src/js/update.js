export function showWarning(errField, errText) {
  errField.replaceChildren();
  errField.textContent = errText;
  errField.prepend(generateWarningSign());
  input.focus();
}

function generateWarningSign() {
  const img = document.createElement("img");
  img.src = "./assets/images/icon-alert.svg";
  img.alt = "error";
  return img;
}
