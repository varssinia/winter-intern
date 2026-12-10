function addNumbers() {
  const text1 = document.getElementById("num1").value;
  const text2 = document.getElementById("num2").value;
  const result = document.getElementById("result");

  if (text1 === "" || text2 === "") {
    result.textContent = "Please enter both numbers";
    return;
  }

  const sum = Number(text1) + Number(text2);
  result.textContent = "Answer: " + sum;
}

document.getElementById("addBtn").addEventListener("click", addNumbers);
