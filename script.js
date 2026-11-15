const stage = document.querySelector(".stage");
const bagTrigger = document.querySelector("#bagTrigger");
const loginCard = document.querySelector("#loginCard");
const closeButton = document.querySelector("#closeButton");
const form = document.querySelector("#loginForm");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const feedback = document.querySelector("#feedback");
const submitButton = document.querySelector("#submitButton");
const buttonLabel = submitButton.querySelector(".button-label");

const DEMO_EMAIL = "demo@example.com";
const DEMO_PASSWORD = "password123";
let authTimer;

function openLogin() {
  stage.classList.add("is-open");
  bagTrigger.setAttribute("aria-expanded", "true");
  loginCard.setAttribute("aria-hidden", "false");
  window.setTimeout(() => emailInput.focus(), 350);
}

function closeLogin() {
  window.clearTimeout(authTimer);
  stage.classList.remove("is-open");
  bagTrigger.setAttribute("aria-expanded", "false");
  loginCard.setAttribute("aria-hidden", "true");
  resetFeedback();
  form.reset();
  setLoading(false);
  bagTrigger.focus();
}

function showFeedback(message, type) {
  feedback.textContent = message;
  feedback.className = `feedback show ${type}`;
}

function resetFeedback() {
  feedback.textContent = "";
  feedback.className = "feedback";
  emailInput.classList.remove("invalid");
  passwordInput.classList.remove("invalid");
}

function setLoading(isLoading) {
  submitButton.disabled = isLoading;
  submitButton.classList.toggle("loading", isLoading);
  buttonLabel.textContent = isLoading ? "Authenticating..." : "Sign In";
}

bagTrigger.addEventListener("click", openLogin);
closeButton.addEventListener("click", closeLogin);

[emailInput, passwordInput].forEach(input => {
  input.addEventListener("input", () => {
    input.classList.remove("invalid");
    if (feedback.classList.contains("error")) resetFeedback();
  });
});

form.addEventListener("submit", event => {
  event.preventDefault();
  resetFeedback();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    showFeedback("Please enter email and password.", "error");
    if (!email) emailInput.classList.add("invalid");
    if (!password) passwordInput.classList.add("invalid");
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    emailInput.classList.add("invalid");
    showFeedback("Please enter a valid email address.", "error");
    emailInput.focus();
    return;
  }

  setLoading(true);
  showFeedback("Checking your details...", "info");

  authTimer = window.setTimeout(() => {
    setLoading(false);

    if (email.toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      showFeedback("✓ Login Successful", "success");
    } else {
      emailInput.classList.add("invalid");
      passwordInput.classList.add("invalid");
      showFeedback("✕ Invalid email or password.", "error");
    }
  }, 1200);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && stage.classList.contains("is-open")) {
    closeLogin();
  }
});
