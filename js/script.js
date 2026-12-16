const menu = document.getElementById('menu');
const links = document.getElementById('links');
if (menu && links) {
  menu.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }));
}
document.getElementById('year').textContent = new Date().getFullYear();

// ============SIDRA - CONTACT FORM VALIDATION===============

const sidraContactForm = document.getElementById("contactForm");

if (sidraContactForm) {

    sidraContactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get input values

        let name = document.getElementById("name").value.trim();

        let email = document.getElementById("email").value.trim();

        let message = document.getElementById("message").value.trim();


        // Check empty fields

        if (name === "" || email === "" || message === "") {

            alert("Please fill all fields.");

        }

        // Check email

        else if (!email.includes("@") || !email.includes(".")) {

            alert("Please enter a valid email.");

        }

        // Success message

        else {

            alert("Thank you! Your message has been submitted.");

            sidraContactForm.reset();

        }

    });

}
