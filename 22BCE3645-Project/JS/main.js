
document.getElementById('form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const userField = document.getElementById('uname').value;
  const passField = document.getElementById('pass').value;
  const message = document.getElementById('msg');

  const isComplex = /^(?=.*[A-Z])(?=.*\d).{8,}$/.test(passField);

  const mockDB = { username: "admin", password: "Admin123" };

  if (!isComplex) {
    message.style.color = "#e74c3c";
    message.textContent = "Password must be 8+ chars with 1 Uppercase & 1 Number.";
  } 
  else if (userField === mockDB.username && passField === mockDB.password) {
    message.style.color = "#2ecc71";
    message.textContent = "Success! Redirecting...";

    setTimeout(() => {
      window.location.href = "dashboard.html"; 
    }, 1000); 
  } 
  else {
    message.style.color = "#e74c3c";
    message.textContent = "Invalid username or password.";
  }
});
