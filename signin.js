// Handle form submission for Matruchhya login
document
  .getElementById("signinForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
      alert("Please enter both email/username and password!");
      return;
    }

    const storedUser = JSON.parse(localStorage.getItem("matruchhyaUser"));

    if (
      storedUser &&
      (username === storedUser.email || username === storedUser.name) &&
      password === storedUser.password
    ) {
      // Set session so cart page knows user is logged in
      localStorage.setItem("matruchhyaSession", JSON.stringify({ loggedIn: true }));

      alert(
        `Welcome back, ${storedUser.name}!\nMatruchhya Customer ID: ${storedUser.userId}`
      );

      window.location.href = "index.html";
    } else {
      alert("Invalid username or password. Please try again!");
    }
  });