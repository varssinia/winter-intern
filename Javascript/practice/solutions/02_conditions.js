let marks = 72;

if (marks >= 75) {
  console.log("Distinction");
} else if (marks >= 60) {
  console.log("First Class");
} else if (marks >= 35) {
  console.log("Pass");
} else {
  console.log("Fail");
}

let attendance = 80;
if (marks >= 35 && attendance >= 75) {
  console.log("Eligible");
} else {
  console.log("Not eligible");
}
