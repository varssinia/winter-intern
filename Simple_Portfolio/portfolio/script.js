// 1. Dark mode button
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "Light mode";
  } else {
    themeBtn.textContent = "Dark mode";
  }
});

// 2. Contact form check
const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", function () {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  const formMessage = document.getElementById("formMessage");

  if (name === "" || email === "" || message === "") {
    formMessage.textContent = "Please fill in all the boxes.";
    formMessage.style.color = "red";
  } else {
    formMessage.textContent = "Thank you, " + name + "! Your message is ready.";
    formMessage.style.color = "green";
  }
});
