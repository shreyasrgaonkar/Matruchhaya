// Function to generate random Matruchhya customer ID
function generateUserId() {
  const prefix = "MATRUCHHAYA";
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}${randomNum}`;
}

// Handle sign-up form submission
document
  .getElementById("signupForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const name            = document.getElementById("name").value.trim();
    const email           = document.getElementById("email").value.trim();
    const city            = document.getElementById("city").value.trim();
    const password        = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();

    if (!name || !email || !city || !password || !confirmPassword) {
      alert("Please fill out all fields!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Password and Confirm Password do not match!");
      return;
    }

    if (password.length < 6) {
      alert("Password should be at least 6 characters long.");
      return;
    }

    const userId = generateUserId();
    const user = { name, email, city, password, userId };

    localStorage.setItem("matruchhyaUser", JSON.stringify(user));
    localStorage.setItem("matruchhyaSession", JSON.stringify({ loggedIn: true }));

    alert(
      `Welcome, ${name}!\nYour Matruchhya Customer ID: ${userId}\nYou can now log in with your email or name.`
    );

    window.location.href = "index.html";
  });