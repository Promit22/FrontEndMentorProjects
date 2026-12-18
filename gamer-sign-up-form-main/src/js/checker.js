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
  // if (
  //   inputType !== "password" &&
  //   inputType !== "cnf-password" &&
  //   !value.trim()
  // ) {
  //   return false;
  // }
  console.log("non password text");

  if (inputType === "text") {
    console.log("value", value);

    return validateText(input, value, errField, ok, textChecks);
  } else if (inputType === "email") {
    return validateEmail(input, value, errField, ok);
  } else if (inputType === "password") {
    const strength = input.parentElement.parentElement.querySelector(
      "#ps-strength-meters",
    );
    const sgtStatus = errField.querySelector("#pw-strength");
    return validatePassword(input, value, errField, strength, sgtStatus, ok);
  } else if (inputType === "cnf-password") {
    return confirmPassword(input, value, errField, ok);
  } else {
    // termAgree(input, )
  }
};
