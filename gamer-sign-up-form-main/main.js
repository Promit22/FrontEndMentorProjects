import { validateFormInput } from "./src/js/checker.js";
import { toggleVisibility } from "./src/js/update.js";
import { checkAllFields, validatePassword } from "./src/js/helper.js";

const form = document.getElementById("reg-form").querySelector("form");
form.addEventListener(
  "blur",
  (e) => {
    const input = e.target;
    if (input.type === "submit" || input.type === "") return;
    console.log("input", input.type, "input checked", input.checked);

    const field = input.closest(".field");
    const errField = field ? field.querySelector(".caption") : "";
    const ok =
      field.querySelector(".ok") || document.getElementById("fallBackOk");

    validateFormInput(input, errField, ok);
  },
  true,
);

document.getElementById("password").addEventListener("input", (e) => {
  const input = e.target;
  input.dataset.touched = "true";
  const errField = input.closest(".field").querySelector(".caption");
  const ok = input.nextElementSibling
    ? input.nextElementSibling.querySelector(".ok")
    : "";
  const strengths = document.getElementById("ps-strength-meters");
  const sgtStatus = errField.querySelector("#pw-strength");
  validatePassword(input, input.value, errField, strengths, sgtStatus, ok);
});

form.addEventListener("click", (e) => {
  const btn = e.target.closest(".pw-visibility");
  if (!btn || !form.contains(btn)) {
    return;
  }
  toggleVisibility(btn);
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  console.log("formdata", formData);
  if (!document.getElementById("term").checked) {
    formData.set("term", "agree");
  }

  const allPassed = Array.from(formData.keys()).every((key) => {
    const passed = checkAllFields(key);
    console.log(key, passed);
    return passed;
  });

  if (!allPassed) return;

  console.log("everything is alright proceed to submission");
});
