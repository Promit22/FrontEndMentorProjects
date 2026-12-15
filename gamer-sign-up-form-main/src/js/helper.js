import { validateFormInput } from "./checker.js";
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

export const validatePassword = (
  input,
  value,
  errField,
  strength,
  sgtStatus,
  ok,
) => {
  console.log(value.length);

  // if (value.length < 8 || value === "") {
  //   console.log("value is empty should show warning");

  //   showWarning(input, errField, ok, "Password field cannot be empty!");
  //   return;
  // } else {
  // }

  normalizeText(errField);
  const requirements = [
    value.length >= 8,
    /[A-Z]/.test(value),
    /[a-z]/.test(value),
    /[0-9]/.test(value),
    /[!@#$%^&*]/.test(value),
  ];

  if (value.length < 8) {
    showWarning(input, errField, ok, "At least 8 character!");
    return;
  }
  const passed = requirements.filter(Boolean).length;

  const levels = [
    { name: "weak", threshold: 1, color: "var(--red-400)" },
    { name: "fair", threshold: 2, color: "var(--amber-400)" },
    { name: "good", threshold: 4, color: "var(--Lime-500)" },
    { name: "excellent", threshold: 5, color: "var(--Lime-500)" },
  ];

  const level = levels.findLast((item) => passed >= item.threshold);

  const strengths = [...strength.children];

  strengths.forEach((s) => {
    s.classList.remove("Weak", "Fair", "Strong", "Excellent");
  });

  if (level) {
    strength.className = level.name;
    sgtStatus.textContent = level.name;
    sgtStatus.style.color = level.color;
    return;
  }

  ok.style.display = "block";
};

export const confirmPassword = (input, value, errField, ok) => {
  const password = document.getElementById("password").value;
  const matched = value === password;
  console.log(value, "value", password, "password");

  if (!matched) {
    if (!password.trim()) {
      showWarning(input, errField, ok, "Set a password first!");
      return;
    }
    showWarning(input, errField, ok, "Password don't match!");
    return;
  }
  ok.style.display = "block";
  errField.textContent = "";
};

export const checkAllFields = (k) => {
  const input = document.getElementById(k);
  const field = input.closest(".field");
  const errField = field.querySelector(".caption");
  const ok = input.nextElementSibling
    ? input.nextElementSibling.querySelector(".ok")
    : "";
  validateFormInput(input, errField, ok);
};
