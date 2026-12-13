import { validateFormInput } from "./src/js/checker.js";
import { toggleVisibility } from "./src/js/update.js";

const form = document.getElementById("reg-form").querySelector("form");
console.log(form);

// form.addEventListener("invalid", (e) => e.preventDefault(), true);
form.addEventListener(
  "input",
  (e) => {
    const input = e.target;
    const errField =
      input.parentElement.parentElement.querySelector(".caption");
    const ok = input.nextElementSibling
      ? input.nextElementSibling.querySelector(".ok")
      : "";

    validateFormInput(input, errField, ok);
  },
  true,
);

// document.getElementById("password").addEventListener("input", (e) => {
//   const input = e.target;
//   const errField = input.parentElement.parentElement.querySelector(".caption");
//   const ok = input.nextElementSibling
//     ? input.nextElementSibling.querySelector(".ok")
//     : "";

//   validateFormInput(input, errField, ok);
// });

// const eyes = form.getElementsByClassName("pw-visibility");
// console.log(eyes);

// for (const eye of eyes) {
//   eye.addEventListener("click", (e) => {
//     toggleVisibility(e.currentTarget);
//   });
// }

form.addEventListener("click", (e) => {
  const btn = e.target.closest(".pw-visibility");
  if (!btn || !form.contains(btn)) {
    return;
  }
  toggleVisibility(btn);
});
