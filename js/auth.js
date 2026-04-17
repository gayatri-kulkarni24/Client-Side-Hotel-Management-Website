function register() {
  let user = r_user.value.trim();
  let pass = r_pass.value.trim();

  if (!user || !pass) return alert("Enter all fields.");

  let users = load("users");
  if (users.find(u => u.user === user)) return alert("User already exists.");

  users.push({ user, pass });
  save("users", users);

  alert("Registered successfully. Login now.");
  location.href = "login.html";
}

function login() {
  let user = l_user.value.trim();
  let pass = l_pass.value.trim();

  let users = load("users");

  let match = users.find(u => u.user === user && u.pass === pass);
  if (!match) return alert("Invalid credentials.");

  localStorage.setItem("loggedInUser", user);
  location.href = "index.html";
}

function logout() {
  localStorage.removeItem("loggedInUser");
  location.href = "login.html";
}

function checkAuth() {
  if (!localStorage.getItem("loggedInUser")) {
    location.href = "login.html";
  }
}
