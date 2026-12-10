// MARKS CALCULATOR: work through the TODOs in order. Save, refresh, check the Console (F12).

// TODO 1: finish getGrade(average). Rules:
//   75 or more = "Distinction", 60 to 74 = "First Class", 35 to 59 = "Pass", below 35 = "Fail"
function getGrade(average) {
  // write your if / else if / else here and return the grade
}

// TODO 2: finish isValid(text). It should return true only when
//   the text is not empty AND the number is between 0 and 100
function isValid(text) {
  // hint: const n = Number(text);  then  return text !== "" && n >= 0 && n <= 100;
}

function calculate() {
  // TODO 3: read the 5 marks as text:  const t1 = document.getElementById("m1").value;  ... up to t5

  // TODO 4: if any mark is not valid, show a message in #error and stop with return
  //   example: if (!isValid(t1) || !isValid(t2) ...) { ... return; }

  // TODO 5: convert to numbers, then total = sum of all 5, average = total / 5

  // TODO 6: result is "Fail" if ANY mark is below 35, otherwise "Pass"

  // TODO 7: show total, average (use toFixed(2)), grade and result with textContent
  console.log("Calculate clicked");
}

function clearAll() {
  // TODO 8 (bonus): empty all 5 inputs, #error, and reset the result lines to "-"
}

document.getElementById("calcBtn").addEventListener("click", calculate);
document.getElementById("clearBtn").addEventListener("click", clearAll);
