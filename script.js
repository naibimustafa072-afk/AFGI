document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

const contactDialog = document.getElementById("contact-dialog");
const contactForm = document.getElementById("contact-form");
const contactSubmit = document.getElementById("contact-submit");
const formFeedback = document.getElementById("form-feedback");
const formResult = document.getElementById("form-result");
const formResultMessage = document.getElementById("form-result-message");

document.querySelectorAll("[data-contact-open]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    formFeedback.hidden = true;
    contactDialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => {
  contactDialog.close();
});

contactDialog.addEventListener("click", (event) => {
  if (event.target === contactDialog) {
    contactDialog.close();
  }
});

function showFormResult(message) {
  contactForm.hidden = true;
  formResultMessage.textContent = message;
  formResult.hidden = false;
  document.getElementById("send-another").focus();
}

document.getElementById("send-another").addEventListener("click", () => {
  contactForm.reset();
  contactForm.hidden = false;
  formResult.hidden = true;
  formFeedback.hidden = true;
  document.getElementById("contact-name").focus();
});

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formFeedback.hidden = true;

  if (!contactForm.reportValidity()) {
    return;
  }

  contactSubmit.disabled = true;
  contactSubmit.textContent = "Sending...";

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" }
    });

    if (!response.ok) {
      throw new Error(`Form submission failed with status ${response.status}`);
    }

    showFormResult("Your inquiry has been sent. Thank you for your interest in working with AFGI.");
  } catch (error) {
    formFeedback.textContent = "We couldn't send your inquiry. Please check your connection and try again.";
    formFeedback.hidden = false;
    console.error("Contact form submission failed:", error);
  } finally {
    contactSubmit.disabled = false;
    contactSubmit.innerHTML = 'Send inquiry <span aria-hidden="true">↗</span>';
  }
});
