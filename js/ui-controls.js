const customSelects = document.querySelectorAll(".custom-select");

customSelects.forEach(function (select) {
  const trigger = select.querySelector(".custom-select-trigger");
  const options = select.querySelectorAll(".custom-select-option");
  const hiddenInput = select.parentElement.querySelector("input[type='hidden']");
  const selectedText = select.querySelector(".custom-select-text");

  trigger.addEventListener("click", function () {
    select.classList.toggle("open");
  });

  options.forEach(function (option) {
    option.addEventListener("click", function () {
      const value = option.dataset.value;

      selectedText.textContent = option.textContent.trim();
      hiddenInput.value = value;

      options.forEach(function (item) {
        item.classList.remove("selected");
      });

      option.classList.add("selected");
      select.classList.remove("open");
    });
  });
});



const numberInput = document.getElementById("questionsNumber");
const numberButtons = document.querySelectorAll(".number-btn");

numberButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    let currentValue = Number(numberInput.value);

    if (button.dataset.action === "increment") {
      if (currentValue < 50) {
        currentValue++;
      }
    }

    if (button.dataset.action === "decrement") {
      if (currentValue > 1) {
        currentValue--;
      }
    }

    numberInput.value = currentValue;
  });
});