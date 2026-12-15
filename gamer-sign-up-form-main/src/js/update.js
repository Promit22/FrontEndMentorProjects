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

// export const toggleVisibility = (btn) => {
//   console.log("called togglevisibility");

//   // const btn = img.closest("button");
//   const input = btn.parentElement.previousElementSibling;
//   if (input.type === "password") {
//     input.type = "text";
//     img.src = "./assets/images/icon-eye.svg";
//   } else {
//     input.type = "password";
//     img.src = "./assets/images/icon-eye-off.svg";
//   }
// };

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
