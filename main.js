document.addEventListener("DOMContentLoaded", () => {

  const mobileBtn = document.getElementById("mobile-menu-btn");
  const navMenu = document.getElementById("nav-menu");

  if (mobileBtn && navMenu) {
    mobileBtn.addEventListener("click", () => {
      navMenu.classList.toggle("hidden");
    });
  }

  const revealElements = document.querySelectorAll(
    ".reveal-left, .reveal-right, .reveal-zoom"
  );

  if (revealElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    }, { threshold: 0.15 });

    revealElements.forEach(el => observer.observe(el));
  }


  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name")?.value;
      const email = document.getElementById("email")?.value;
      const message = document.getElementById("message")?.value;

      console.log("Form submitted:", { name, email, message });

      alert("Tak for din besked! Jeg vender tilbage hurtigst muligt.");

      contactForm.reset();
    });
  }

});