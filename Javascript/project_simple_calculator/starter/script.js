// SIMPLE CALCULATOR: work through the TODOs in order.

// TODO 1: finish calculate(op). It receives "+", "-", "*" or "/"
function calculate(op) {
  // a) read both boxes as text:  document.getElementById("num1").value
  // b) if either is empty, show "Enter both numbers." in #error and return
  // c) convert to numbers with Number()
  // d) use if / else if to do the right operation
  // e) for "/" check b === 0 first and show "Cannot divide by zero."
  // f) show the result in #answer with textContent
  console.log("operator:", op);
}

// TODO 2: connect the four buttons. Example for the first one:
document.getElementById("add").addEventListener("click", function () {
  calculate("+");
});
// ...now do the same for "sub", "mul" and "div"

// TODO 3 (bonus): add a Clear button that empties both boxes and the answer
