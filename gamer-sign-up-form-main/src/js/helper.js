import { showWarning } from "./update.js";

export const validateText = (input, value, errField, textChecks) => {
  const result = textChecks.find(([check]) => check(value));
  console.log(result);

  if (result) {
    showWarning(errField, result[1]);
    return;
  }
  errField.textContent = "3-20 characters: letters, numbers, _ or -";
};
