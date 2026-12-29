function showLogin(e) {
  e.preventDefault();
  document.getElementById("regSection").style.display = "none";
  document.getElementById("loginSection").style.display = "block";
}
function handleLogin(e) {
  e.preventDefault();
  const user = document.getElementById("loginUser").value;
  document.getElementById("loginMsg").innerText = "Logged in as " + user;
}
