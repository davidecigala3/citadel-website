const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

function closeMenu() {
    mainNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
    menuButton.textContent = "☰";
}

menuButton.addEventListener("click", function () {
    const menuIsOpen = mainNav.classList.toggle("is-open");

    menuButton.setAttribute("aria-expanded", menuIsOpen);
    menuButton.setAttribute(
        "aria-label",
        menuIsOpen ? "Close navigation menu" : "Open navigation menu"
    );
    menuButton.textContent = menuIsOpen ? "×" : "☰";
});

// Close menu after selecting a link
const navLinks = mainNav.querySelectorAll("a");

navLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
});

// Close menu with Escape key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeMenu();
    }
});




const year = document.getElementById("current-year");

year.textContent = new Date().getFullYear();



const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", function (event) {

    // Prevent page reload
    event.preventDefault();

    // Check required fields and email format
    if (!contactForm.checkValidity()) {
        formFeedback.textContent =
            "Please complete all fields with a valid email address.";

        contactForm.reportValidity();
        return;
    }

    // Display success message
    formFeedback.textContent =
        "Thank you! Your message has been validated successfully.";

    // Reset form
    contactForm.reset();
});