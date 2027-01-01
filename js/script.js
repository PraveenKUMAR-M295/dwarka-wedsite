const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-menu");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        navigation.classList.toggle("active");
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navigation.classList.remove("active");
        });
    });
}

const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

const quoteForm = document.getElementById("quoteForm");
if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const status = document.getElementById("formStatus");
        if (status) {
            status.style.display = "block";
            status.textContent = "Thank you! Your enquiry has been prepared. For a faster response, please also email us directly at dwarkablastersandfabricators@gmail.com.";
        }
        quoteForm.reset();
    });
}
