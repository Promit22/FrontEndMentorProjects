import {
  validateText,
  validateEmail,
  validatePassword,
  confirmPassword,
  termAgree,
} from "./helper.js";

const textChecks = [
  [(v) => v.length < 3, "Use at least 3 characters"],
  [(v) => v.length > 20, "Max length for callsign is 20"],
];

export const validateFormInput = (input, errField, ok) => {
  const value = input.value;
  const inputType = input.dataset.validate;
  let trimmedValue = null;
  input.dataset.touched ||= "true";

  if (inputType !== "password" && inputType !== "cnf-password") {
    trimmedValue = value.trim();
  }
  if (trimmedValue && trimmedValue.length === 0) {
    return false;
  }

  if (inputType === "text") {
    console.log("value", value);

    return validateText(input, trimmedValue, errField, ok, textChecks);
  } else if (inputType === "email") {
    return validateEmail(input, trimmedValue, errField, ok);
  } else if (inputType === "password") {
    const strength = input.parentElement.parentElement.querySelector(
      "#ps-strength-meters",
    );
    const sgtStatus = errField.querySelector("#pw-strength");
    return validatePassword(input, value, errField, strength, sgtStatus, ok);
  } else if (inputType === "cnf-password") {
    return confirmPassword(input, value, errField, ok);
  } else {
    return termAgree(input, errField);
  }
};
