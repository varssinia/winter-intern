function getGrade(average) {
  if (average >= 75) {
    return "Distinction";
  } else if (average >= 60) {
    return "First Class";
  } else if (average >= 35) {
    return "Pass";
  } else {
    return "Fail";
  }
}

function isValid(text) {
  const n = Number(text);
  return text !== "" && n >= 0 && n <= 100;
}

function calculate() {
  const t1 = document.getElementById("m1").value;
  const t2 = document.getElementById("m2").value;
  const t3 = document.getElementById("m3").value;
  const t4 = document.getElementById("m4").value;
  const t5 = document.getElementById("m5").value;
  const error = document.getElementById("error");

  if (!isValid(t1) || !isValid(t2) || !isValid(t3) || !isValid(t4) || !isValid(t5)) {
    error.textContent = "Enter marks between 0 and 100 for all 5 subjects.";
    return;
  }
  error.textContent = "";

  const m1 = Number(t1);
  const m2 = Number(t2);
  const m3 = Number(t3);
  const m4 = Number(t4);
  const m5 = Number(t5);

  const total = m1 + m2 + m3 + m4 + m5;
  const average = total / 5;

  let status = "Pass";
  if (m1 < 35 || m2 < 35 || m3 < 35 || m4 < 35 || m5 < 35) {
    status = "Fail";
  }

  document.getElementById("total").textContent = total;
  document.getElementById("average").textContent = average.toFixed(2);
  document.getElementById("grade").textContent = status === "Fail" ? "Fail" : getGrade(average);
  document.getElementById("status").textContent = status;
}

function clearAll() {
  const ids = ["m1", "m2", "m3", "m4", "m5"];
  for (let i = 0; i < ids.length; i++) {
    document.getElementById(ids[i]).value = "";
  }
  document.getElementById("error").textContent = "";
  document.getElementById("total").textContent = "-";
  document.getElementById("average").textContent = "-";
  document.getElementById("grade").textContent = "-";
  document.getElementById("status").textContent = "-";
}

document.getElementById("calcBtn").addEventListener("click", calculate);
document.getElementById("clearBtn").addEventListener("click", clearAll);
