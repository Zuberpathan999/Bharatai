const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const output = document.getElementById("formMessage");

  if (name === "" || email === "" || message === "") {
    output.textContent = "All fields are required!";
    output.style.color = "red";
    return;
  }

  if (!email.includes("@")) {
    output.textContent = "Please enter a valid email!";
    output.style.color = "red";
    return;
  }

  output.textContent = "Message sent successfully!";
  output.style.color = "green";

  form.reset();
});