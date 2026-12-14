import {
  validateText,
  validateEmail,
  validatePassword,
  confirmPassword,
} from "./helper.js";

const textChecks = [
  [(v) => v.length < 3, "Use at least 3 characters"],
  [(v) => v.length > 20, "Max length for callsign is 20"],
];

export const validateFormInput = (input, errField, ok) => {
  const value = input.value;
  const inputType = input.dataset.validate;
  console.log(inputType);
  console.log("call for submit", input, value);

  if (
    inputType !== "password" &&
    inputType !== "cnf-password" &&
    !value.trim()
  ) {
    console.log("in the p/cf/space check");

    return;
  }

  console.log("came past the p/cf/space  check");

  if (inputType === "text") {
    validateText(input, value, errField, ok, textChecks);
  } else if (inputType === "email") {
    validateEmail(input, value, errField, ok);
  } else if (inputType === "password") {
    const strength = input.parentElement.parentElement.querySelector(
      "#ps-strength-meters",
    );
    const sgtStatus = errField.querySelector("#pw-strength");
    validatePassword(input, value, errField, strength, sgtStatus, ok);
  } else if (inputType === "cnf-password") {
    confirmPassword(input, value, errField, ok);
  } else {
    // termAgree(input, )
    console.log("checked", input.checked, value);
  }
};
