// Task 1
const refs = {
    redEl: document.querySelector('input[name="color"][value="red"]'),
    whiteEl: document.querySelector('input[name="color"][value="white"]'),
    greenEl: document.querySelector('input[name="color"][value="green"]'),
};
refs.redEl.addEventListener("click", onElClick);
refs.whiteEl.addEventListener("click", onElClick);
refs.greenEl.addEventListener("click", onElClick);
function onElClick(e) {
    document.body.style.backgroundColor = e.target.value;
};
// Task 2
const refsSecond = {
  nameInputEl: document.querySelector("#name-input"),
  nameOutputEl: document.querySelector("#name-output"),
  validationInputEl: document.querySelector("#validation-input"),
};

refsSecond.nameInputEl.addEventListener("input", onNameInputClick)
function onNameInputClick(event) {
const value = event.target.value.trim();
  refsSecond.nameOutputEl.textContent = value ? value : "незнайомець";
};
refsSecond.validationInputEl.addEventListener("blur", onvalidationInputElClick);
function onvalidationInputElClick(event) {
    const input = event.target;
    const requiredLength = Number(input.dataset.length);
    const currentLength = input.value.trim().length;

    if (currentLength === requiredLength) {
        input.classList.add("valid");
        input.classList.remove("invalid");
    } else {
        input.classList.add("invalid");
        input.classList.remove("valid");
    }
 }
// Task 3
const refsThird = {
    controlEl: document.getElementById("font-size-control"),
    textEl: document.getElementById("text"),
};
refsThird.controlEl.addEventListener("input", onControElInput);
function onControElInput(event) {
     refsThird.textEl.style.fontSize = `${event.target.value}px`;
}











