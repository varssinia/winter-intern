function calculate(op) {
  const text1 = document.getElementById("num1").value;
  const text2 = document.getElementById("num2").value;
  const error = document.getElementById("error");
  const answer = document.getElementById("answer");

  if (text1 === "" || text2 === "") {
    error.textContent = "Enter both numbers.";
    answer.textContent = "-";
    return;
  }

  const a = Number(text1);
  const b = Number(text2);
  let result;

  if (op === "+") {
    result = a + b;
  } else if (op === "-") {
    result = a - b;
  } else if (op === "*") {
    result = a * b;
  } else if (b === 0) {
    error.textContent = "Cannot divide by zero.";
    answer.textContent = "-";
    return;
  } else {
    result = a / b;
  }

  error.textContent = "";
  answer.textContent = result;
}

document.getElementById("add").addEventListener("click", function () {
  calculate("+");
});
document.getElementById("sub").addEventListener("click", function () {
  calculate("-");
});
document.getElementById("mul").addEventListener("click", function () {
  calculate("*");
});
document.getElementById("div").addEventListener("click", function () {
  calculate("/");
});
