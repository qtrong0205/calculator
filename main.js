// lấy các phần tử cần tương tác
const inputDisplay = document.querySelector(".input");
const btnList = document.querySelectorAll(".item");

btnList.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.textContent === "AC") {
      inputDisplay.textContent = "0";
    } else if (btn.textContent === "DEL") {
      if (inputDisplay.textContent !== "0") {
        let textInput = inputDisplay.textContent;
        textInput = textInput.substring(0, textInput.length - 1);
        inputDisplay.textContent = textInput;
      }
      if (inputDisplay.textContent.length === 0) {
        inputDisplay.textContent = "0";
      }
    } else {
      if (btn.textContent === "=") {
        let res = eval(inputDisplay.textContent);
        inputDisplay.textContent = Number(res.toFixed(3));
        return;
      }
      if (inputDisplay.textContent === "0") {
        inputDisplay.textContent = btn.textContent;
      } else {
        inputDisplay.textContent += btn.textContent;
      }
    }
  });
});
