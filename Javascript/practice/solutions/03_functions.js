function add(a, b) {
  return a + b;
}
console.log(add(5, 3));

function area(length, width) {
  return length * width;
}
console.log(area(4, 6));

function isAdult(age) {
  return age >= 18;
}
console.log(isAdult(20), isAdult(15));

function getGrade(marks) {
  if (marks >= 35) {
    return "Pass";
  }
  return "Fail";
}
console.log(getGrade(50), getGrade(20));
