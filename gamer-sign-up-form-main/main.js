import { validateFormInput } from "./src/js/checker.js";

const form = document.getElementById("reg-form").querySelector("form");
console.log(form);

form.addEventListener("invalid", (e) => e.preventDefault(), true);
form.addEventListener(
  "blur",
  (e) => {
    const input = e.target;
    const errField = input.parentElement.querySelector(".caption");
    const ok = input.nextElementSibling.querySelector(".ok");

    validateFormInput(input, errField, ok);
    /*
    Write warning functions(todo for 10 December 2026) before 1 pm local time or be executed
    */
  },
  true,
);
