import { validateFormInput } from "./checker.js";
import { normalizeText, showWarning, toggleErrVisibility } from "./update.js";

// export const validateText = (input, value, errField, ok, textChecks) => {
//   const result = textChecks.find(([check]) => check(value));
//   console.log("result", result);

//   if (result) {
//     showWarning(input, errField, ok, result[1]);
//     return false;
//   }
//   errField.textContent = "3-20 characters: letters, numbers, _ or -";
//   ok.style.display = "block";
//   normalizeText(errField);
//   return true;
// };

export const validateText = (input, value, errField, ok, textChecks) => {
  const isEmpty = value.length === 0;
  const result = textChecks.find(([check]) => check(value));
  const touched = input.dataset.touched === "true";
  let message = "";

  if (isEmpty) {
    message = touched
      ? "Please provide a name with at least 3 characters."
      : "";
  } else if (result) {
    message = result[1];
  }

  if (errField.textContent !== message && message !== "") {
    showWarning(input, errField, message);
  } else if (message === "") {
    errField.textContent = "3-20 characters: letters, numbers, _ or -";
    normalizeText(errField);
  }

  const showOk = isValid && !isEmpty;
  ok.classList.toggle("is-hidden", showOk);
  return isValid;
};

export const validateEmail = (input, value, errField, ok) => {
  const isEmpty = value.length === 0;
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const touched = input.dataset.touched === "true";

  let message = "";
  if (isEmpty) {
    message = touched ? "Please provide an email." : "";
  } else if (!isValid) {
    message =
      "That doesn't look like a valid email. Proceed if it's intentional.";
  }

  if (errField.textContent !== message && message !== "") {
    showWarning(input, errField, message);
  } else if (message === "") errField.replaceChildren();

  const showOk = isValid && !isEmpty;
  ok.classList.toggle("is-hidden", showOk);

  return isValid;
};

// export const validateEmail = (input, value, errField, ok) => {
//   let lastMsg = null;
//   if (value.length === 0 && errField.dataset.updated === "false") {
//     showWarning(input, errField, ok, "Please provide an email.");
//     errField.dataset.updated = true;
//     return false;
//   } else {
//     errField.dataset.updated = false;
//   }

//   normalizeText(errField);
//   const check = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   const result = check.test(value);
//   // console.log("errfield", errField.textContent, "lastmsg", lastMsg);
//   const updated = errField.dataset;
//   if (!result && errField.dataset.updated === "false") {
//     console.log(
//       "running warning function",
//       "lastmsg",
//       lastMsg !== errField.textContent,
//     );
//     errField.dataset.updated = true;
//     lastMsg = showWarning(
//       input,
//       errField,
//       ok,
//       "That doesn't look like a valid email. Proceed if it's intentional.",
//     );
//     return false;
//   }
//   console.log("maybe not running the check", result, updated.updated);

//   if (result) {
//     errField.dataset.updated = false;
//     errField.textContent = "";
//     ok.style.display = "block";
//     normalizeText(errField);
//   }
//   return true;
// };

export const validatePassword = (
  input,
  value,
  errField,
  strength,
  sgtStatus,
  ok,
) => {
  if (value.length === 0) {
    toggleErrVisibility(errField);
    input.focus();
    input.setCustomValidity("Use at least 8 characters!");
    return false;
  }
  errField.classList.remove("is-error");
  input.setCustomValidity("");

  const requirements = [
    value.length >= 8,
    /[A-Z]/.test(value),
    /[a-z]/.test(value),
    /[0-9]/.test(value),
    /[!@#$%^&*]/.test(value),
  ];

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
    ok.style.display = "block";
    return true;
  }

  ok.style.display = "none";
  return true;
};

export const confirmPassword = (input, value, errField, ok) => {
  const password = document.getElementById("password").value;
  const matched = value === password;
  if (!matched) {
    if (!password.trim()) {
      showWarning(input, errField, ok, "Set a password first!");
      return false;
    }
    showWarning(input, errField, ok, "Password don't match!");
    return false;
  }
  ok.style.display = "block";
  errField.textContent = "";
  return true;
};

export const checkAllFields = (k) => {
  console.log("called checkallfields", k);

  const input = document.getElementById(k);
  const field = input.closest(".field");
  const errField = field.querySelector(".caption");
  const ok = input.nextElementSibling
    ? input.nextElementSibling.querySelector(".ok")
    : "";
  console.log(input, field, errField, ok);

  const passed = validateFormInput(input, errField, ok);
  console.log("passed from checkfields", passed);

  return passed;
};
