// === Part 1: Event Handling ===
const btn = document.getElementById("clickBtn");
const msg = document.getElementById("message");

btn.addEventListener("click", () => {
  msg.textContent = " Button was clicked!";
});

// === Part 2: Interactive Elements ===
// Dark Mode Toggle
const toggleBtn = document.getElementById("toggleMode");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});


const faqBtn = document.querySelector(".faq-question");
const faqAnswer = document.querySelector(".faq-answer");

faqBtn.addEventListener("click", () => {
  faqAnswer.style.display = faqAnswer.style.display === "block" ? "none" : "block";
});

// === Part 3: Form Validation ===
const form = document.getElementById("signupForm");
const feedback = document.getElementById("formFeedback");

form.addEventListener("submit", function(event) {
  event.preventDefault(); 

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();


  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (name.length < 2) {
    feedback.textContent = "❌ Name must be at least 2 characters.";
    feedback.className = "error";
  } else if (!email.match(emailPattern)) {
    feedback.textContent = "❌ Enter a valid email address.";
    feedback.className = "error";
  } else if (password.length < 6) {
    feedback.textContent = "❌ Password must be at least 6 characters.";
    feedback.className = "error";
  } else {
    feedback.textContent = "✅ Form submitted successfully!";
    feedback.className = "success";
  }
});