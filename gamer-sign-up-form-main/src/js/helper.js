import { normalizeText, showWarning } from "./update.js";

export const validateText = (input, value, errField, textChecks) => {
  const result = textChecks.find(([check]) => check(value));
  console.log(result);

  if (result) {
    showWarning(input, errField, result[1]);
    return;
  }
  errField.textContent = "3-20 characters: letters, numbers, _ or -";
  normalizeText(errField);
};

export const validateEmail = (input, value, errField) => {
  const check = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const result = check.test(value);
  console.log("in validate email", result);
  if (!result) {
    showWarning(
      input,
      errField,
      "That doesn't look like a valid email. Proceed if it's intentional.",
    );
    return;
  }
  errField.textContent = "&#8203;";
};
