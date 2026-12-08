const form = document.getElementById("reg-form").querySelector("form");
console.log(form);
form.addEventListener(
  "invalid",
  (e) => {
    e.preventDefault();
    const input = e.target;
    const errField = input.parentElement.querySelector(".caption");
    console.log(errField);
    console.log(input.value.length);
    const inputLength = input.value.length;

    switch (true) {
      case inputLength < 3:
        errField.textContent = "Use at least 3 character";
        console.log("in switch");
        break;
    }
  },
  true,
);
