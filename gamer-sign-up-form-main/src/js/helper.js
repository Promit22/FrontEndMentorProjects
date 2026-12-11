import { normalizeText, showWarning } from "./update.js";

export const validateText = (input, value, errField, ok, textChecks) => {
  const result = textChecks.find(([check]) => check(value));
  console.log(result);

  if (result) {
    showWarning(input, errField, ok, result[1]);
    return;
  }
  errField.textContent = "3-20 characters: letters, numbers, _ or -";
  ok.style.display = "block";
  normalizeText(errField);
};

export const validateEmail = (input, value, errField, ok) => {
  const check = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const result = check.test(value);
  console.log("in validate email", result);
  if (!result) {
    showWarning(
      input,
      errField,
      ok,
      "That doesn't look like a valid email. Proceed if it's intentional.",
    );
    return;
  }
  // errField.innerHTML = "&#8203;";
  errField.textContent = "\u{200B}";
  ok.style.display = "block";
  normalizeText(errField);
};
