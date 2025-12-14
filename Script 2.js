const form = document.getElementById("myForm");
const inputs = document.querySelectorAll("input");
const successMsg = document.querySelector(".success");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let valid = true;
  successMsg.textContent = "";

  inputs.forEach(input => {
    const error = input.nextElementSibling;
    error.textContent = "";

    if (input.value.trim() === "") {
      error.textContent = "This field is required";
      valid = false;
    }
  });

  const email = document.getElementById("email");
  if (!email.value.includes("@")) {
    email.nextElementSibling.textContent = "Invalid email format";
    valid = false;
  }

  const password = document.getElementById("password");
  if (password.value.length < 6) {
    password.nextElementSibling.textContent = "Password must be 6+ characters";
    valid = false;
  }

  if (valid) {
    successMsg.textContent = "Form submitted successfully!";
    form.reset();
  }
});
