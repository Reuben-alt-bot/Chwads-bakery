let cartCount = 0;

// Cart
function addToCart() {
  cartCount++;
  document.getElementById("cartCount").textContent = cartCount;
}

// Greeting & Date
const greeting = document.getElementById("greeting");
const date = document.getElementById("date");

if (greeting && date) {
  const hour = new Date().getHours();
  let message = "Good Evening";

  if (hour < 12) message = "Good Morning";
  else if (hour < 18) message = "Good Afternoon";

  greeting.textContent = message;
  date.textContent = new Date().toDateString();
}

// Form validation
function validateForm() {
  const email = document.getElementById("email").value;
  if (!email.includes("@")) {
    alert("Please enter a valid email address");
    return false;
  }
  alert("Message sent successfully!");
  return true;
}

// Theme toggle
const toggle = document.getElementById("themeToggle");
if (toggle) {
  toggle.onclick = () => document.body.classList.toggle("dark");
}