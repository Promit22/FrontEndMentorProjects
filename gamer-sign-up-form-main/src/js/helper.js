import { validateFormInput } from "./checker.js";
import { normalizeText, showWarning, toggleErrVisibility } from "./update.js";

const cStatus = document.getElementById("callsign-status");
const eStatus = document.getElementById("email-status");
const pStatus = document.getElementById("password-status");
const cfStatus = document.getElementById("cnf-status");
const tStatus = document.getElementById("term-status");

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
    cStatus.textContent = "too short";
    // cStatus.classList.remove("status-good");
    cStatus.classList.add("status-warning");
  } else if (message === "") {
    errField.textContent = "3-20 characters: letters, numbers, _ or -";
    normalizeText(errField);
    cStatus.textContent = "OK";
    cStatus.classList.remove("status-warning");
    // cStatus.classList.add("status-passed");
  }

  console.log("result", result);

  const showOk = !result && !isEmpty;
  ok.classList.toggle("is-hidden", showOk);
  return message === "";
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
    eStatus.textContent = "malformed";
    eStatus.classList.add("status-warning");
  } else if (message === "") {
    errField.replaceChildren();
    eStatus.textContent = "ok";
    eStatus.classList.remove("status-warning");
  }

  const showOk = isValid && !isEmpty;
  ok.classList.toggle("is-hidden", showOk);

  return isValid;
};

export const validatePassword = (
  input,
  value,
  errField,
  strength,
  sgtStatus,
  ok,
) => {
  const requirements = [
    value.length >= 8,
    /[A-Z]/.test(value),
    /[a-z]/.test(value),
    /[0-9]/.test(value),
    /[!@#$%^&*]/.test(value),
  ];

  const levels = [
    { name: "weak", threshold: 1, color: "var(--red-400)" },
    { name: "fair", threshold: 2, color: "var(--amber-400)" },
    { name: "good", threshold: 4, color: "var(--Lime-500)" },
    { name: "excellent", threshold: 5, color: "var(--Lime-500)" },
  ];

  const touched = input.dataset.touched === "true";

  if (value.length < 8 && touched) {
    if (!errField.classList.contains("is-error")) toggleErrVisibility(errField);
    input.setCustomValidity("Use at least 8 characters!");
    pStatus.textContent = "too short";
    pStatus.classList.toggle("status-warning", value.length < 8);
    ok.style.display = "none";
    return false;
  }

  //fixia pw strength meter update
  //pending status of pw
  //pw status
  //else get executed

  console.log("length of value", value.length);
  console.log("errfield", errField);

  // errField.classList.remove("is-error");
  input.setCustomValidity("");
  errField.classList.toggle("is-error", value.length >= 8);
  pStatus.classList.toggle("status-warning", value.length >= 8);
  toggleErrVisibility(errField);

  const passed = requirements.filter(Boolean).length;

  const level = levels.findLast((item) => passed >= item.threshold);

  const strengths = [...strength.children];

  strengths.forEach((s) => {
    s.classList.remove("weak", "fair", "good", "excellent");
  });

  console.log("level", level);

  if (level) {
    const short = value.length < 8;
    strength.className = level.name;
    sgtStatus.textContent = level.name;
    sgtStatus.style.color = level.color;
    // if (short) {
    //   toggleErrVisibility(errField);
    //   pStatus.textContent === "too short"
    //     ? ""
    //     : (pStatus.textContent = "too short");
    //   pStatus.classList.toggle("status-warning", short);
    //   ok.style.display = "none";
    // }
    // if (short) return false;
    ok.style.display = "block";
    pStatus.textContent = "ok";

    return true;
  }

  ok.style.display = "none";
  return false;
};

export const confirmPassword = (input, value, errField, ok) => {
  const password = document.getElementById("password").value;
  const matched = value === password;
  const isEmpty = value.length === 0;

  const touched = input.dataset.touched === "true";
  let message = "";

  if (isEmpty) {
    message = touched ? "Please confirm password." : "";
  } else if (!matched) {
    message = "Password doesn't match";
  }

  if (errField.textContent !== message && message !== "") {
    showWarning(input, errField, message);
    cfStatus.textContent = "mismatch";
    cfStatus.classList.add("status-warning");
  } else if (message === "") {
    errField.replaceChildren();
    cfStatus.textContent = "ok";
    cfStatus.classList.remove("status-warning");
  }

  const showOk = matched && !isEmpty;
  ok.classList.toggle("is-hidden", showOk);

  return matched;
};

// export const confirmPassword = (input, value, errField, ok) => {
//   const password = document.getElementById("password").value;
//   const matched = value === password;
//   if (!matched) {
//     if (!password.trim()) {
//       showWarning(input, errField, ok, "Set a password first!");
//       return false;
//     }
//     showWarning(input, errField, ok, "Password don't match!");
//     return false;
//   }
//   ok.style.display = "block";
//   errField.textContent = "";
//   return true;
// };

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
