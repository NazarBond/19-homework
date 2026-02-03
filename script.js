
const colorRadios = document.querySelectorAll('input[name="color"]');

colorRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    document.body.style.backgroundColor = radio.value;
  });
});


const nameInput = document.getElementById("name-input");
const nameOutput = document.getElementById("name-output");

nameInput.addEventListener("input", () => {
  nameOutput.textContent =
    nameInput.value.trim() === "" ? "незнайомець" : nameInput.value;
});


const validationInput = document.getElementById("validation-input");
const requiredLength = Number(validationInput.dataset.length);

validationInput.addEventListener("blur", () => {
  if (validationInput.value.length === requiredLength) {
    validationInput.classList.add("valid");
    validationInput.classList.remove("invalid");
  } else {
    validationInput.classList.add("invalid");
    validationInput.classList.remove("valid");
  }
});


const fontSizeControl = document.getElementById("font-size-control");
const text = document.getElementById("text");

fontSizeControl.addEventListener("input", () => {
  text.style.fontSize = `${fontSizeControl.value}px`;
});
