import { validateFormInput } from "./src/js/checker.js";
import { toggleVisibility } from "./src/js/update.js";
import { checkAllFields, validatePassword } from "./src/js/helper.js";

const form = document.getElementById("reg-form").querySelector("form");
form.addEventListener(
  "blur",
  (e) => {
    const input = e.target;
    const errField = input.closest(".field").querySelector(".caption");
    const ok = input.nextElementSibling
      ? input.nextElementSibling.querySelector(".ok")
      : "";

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

// form.addEventListener("submit", (e) => {
//   e.preventDefault();
//   const formData = new FormData(form);
//   formData.forEach((v, k) => {
//     const passed = checkAllFields(k);
//     console.log(passed);

//     if (!passed) return;
//   });
//   console.log("everything is alright proceed to submission");
// });

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(form);

  const allPassed = Array.from(formData.keys()).every((key) => {
    const passed = checkAllFields(key);
    console.log(key, passed);
    return passed;
  });

  if (!allPassed) return;

  console.log("everything is alright proceed to submission");
});
