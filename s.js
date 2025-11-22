function show() {
  let showInput = document.getElementById("show");
  let btn = document.getElementById("toggleBtn");

  if (showInput.type === 'password') {
    showInput.type = 'text';
    btn.innerHTML = `<i class="fa-solid fa-eye"></i>`;
  } else {
    showInput.type = 'password';
    btn.innerHTML = `<i class="fa-solid fa-eye-slash"></i>`;
  }
}

function savePassword() {
  let username = document.getElementById("username").value;
  let inputPassword = document.getElementById("show").value;

  let password = "Fr-Tom-Gamal-Z";
  let username1 = "Gamal";

  if (inputPassword === password && username === username1) {
    window.location.href = "app.html";
  } else {
    window.location.href = "sign in.html";
  }
}
