document.getElementById("cta-btn").addEventListener("click", () => {
  alert("Thanks for your interest! You'll be redirected shortly.");
});

document.getElementById("subscribe-btn").addEventListener("click", () => {
  const email = document.getElementById("email-input").value;
  if (email && email.includes("@")) {
    alert("Thank you for subscribing!");
  } else {
    alert("Please enter a valid email address.");
  }
});

// Fade in sections on scroll
const sections = document.querySelectorAll(".features, .about, .contact");

window.addEventListener("scroll", () => {
  const triggerBottom = window.innerHeight * 0.8;

  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < triggerBottom) {
      section.style.opacity = "1";
      section.style.transform = "translateY(0)";
      section.style.transition = "all 1s ease-out";
    }
  });
});
