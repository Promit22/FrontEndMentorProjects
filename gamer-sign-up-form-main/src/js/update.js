export function showWarning(input, errField, ok, errText) {
  if (errField.textContent) errField.replaceChildren();

  errField.textContent = errText;
  errField.prepend(generateWarningSign());
  errField.classList.add("warning");
  input.dataset.validate === "password"
    ? (errField.style.justifyContent = "flex-start")
    : "";
  ok.style.display = "none";
  input.focus();
  return;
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

export const toggleVisibility = (btn) => {
  const field = btn.closest(".field.password");
  const input = field.querySelector("input");
  const img = btn.querySelectorAll("img");

  const show = input.type === "password";
  img.forEach((img) => {
    img.classList.contains("hide")
      ? img.classList.remove("hide")
      : img.classList.add("hide");
  });

  if (show) {
    input.type = "text";
  } else {
    input.type = "password";
  }
};

export const toggleErrVisibility = (errField) => {
  errField.classList.add("is-error");
};
