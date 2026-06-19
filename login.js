const loginBtn = document.getElementById("loginBtn");
const statusBox = document.getElementById("loginStatus");
const reset = document.getElementById("resetPassword");

loginBtn.addEventListener("click", () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if(!email || !password){
    statusBox.textContent = "Email aur password dono daalo.";
    return;
  }

  localStorage.setItem("rihanCourseLogin", email);
  statusBox.textContent = "Login successful! Ab aap courses open kar sakte ho.";
});

reset.addEventListener("click", (e) => {
  e.preventDefault();
  statusBox.textContent = "Demo reset: real password reset ke liye Firebase/backend chahiye.";
});
