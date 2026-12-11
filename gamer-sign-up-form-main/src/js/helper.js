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
  errField.textContent = "";
  ok.style.display = "block";
  normalizeText(errField);
};

export const validatePassword = (input, value, strength, sgtStatus, ok) => {
  const length = value.length >= 8;
  const upper = /[A-Z]/.test(value);
  const lower = /[a-z]/.test(value);
  const number = /[0-9]/.test(value);
  const special = /[!@#$%^&*]/.test(value);

  const passed = [length, upper, lower, number, special].filter(Boolean).length;

  const strengths = Array.from(strength.children);
  console.log(strengths);

  if (passed === 5) {
    strengths.forEach((s) => s.classList.add("excellent"));
    sgtStatus.textContent = "Excellent";
    sgtStatus.style.color = "var(--Lime-500)";
  } else if (passed >= 4) {
    strengths.slice(0, 3).forEach((s) => s.classList.add("good"));
    strengths.slice(3).forEach((s) => s.classList.remove("good"));
    sgtStatus.textContent = "Good";
    sgtStatus.style.color = "var(--Lime-500)";
  } else if (passed > 1) {
    strengths.slice(0, 2).forEach((s) => s.classList.add("fair"));
    sgtStatus.textContent = "Fair";
    sgtStatus.style.color = "var(--amber-400)";
  } else {
    strengths[0].classList.add("weak");
    sgtStatus.textContent = "Weak";
    sgtStatus.style.color = "var(--red-400";
  }
};
