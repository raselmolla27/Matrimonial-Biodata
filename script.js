var openBtn = document.getElementById("openLogin");
var closeBtn = document.getElementById("closeLogin");
var modal = document.getElementById("loginModal");
var form = document.getElementById("loginForm");
var msg = document.getElementById("loginMsg");

openBtn.onclick = function () {
  modal.classList.add("show");
  msg.innerHTML = "";
};

closeBtn.onclick = function () {
  modal.classList.remove("show");
};

modal.onclick = function (e) {
  if (e.target === modal) {
    modal.classList.remove("show");
  }
};

form.onsubmit = function (e) {
  e.preventDefault();

  var user = document.getElementById("username").value;
  var pass = document.getElementById("password").value;

  if (user === "admin" && pass === "1234") {
    msg.innerHTML = "✅ Login successful!";
    msg.style.color = "green";

    openBtn.innerHTML = "Logged in";
    openBtn.disabled = true;

    setTimeout(function () {
      modal.classList.remove("show");
    }, 1000);
  } else {
    msg.innerHTML = "❌ Wrong username or password.";
    msg.style.color = "red";
  }
};
