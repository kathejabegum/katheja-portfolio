// Small progressive enhancement: update the year and provide accessible form feedback.
document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.querySelector("#form-status");
    if (!contactForm.reportValidity()) return;
    status.textContent = "Thank you! The form is working, but it is not connected to an email service yet.";
    contactForm.reset();
  });
}
