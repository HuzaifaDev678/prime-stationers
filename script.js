
// 1. Smooth Scrolling
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


// 2. Active Navigation Link
window.addEventListener("scroll", function() {

    let current = "";

    document.querySelectorAll("section").forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});


// 3. Header Shadow on Scroll
const header = document.querySelector("header");

window.addEventListener("scroll", function() {

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 3px 10px rgba(0,0,0,0.2)";
    } else {
        header.style.boxShadow = "none";
    }
});


// 4. Section Animation
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }

    });

}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});


// 5. Back to Top Button
const topButton = document.createElement("button");

topButton.innerHTML = "↑";
topButton.id = "backToTop";

document.body.appendChild(topButton);

topButton.style.cssText = `
    position: fixed;
    bottom: 25px;
    right: 25px;
    width: 45px;
    height: 45px;
    border: none;
    border-radius: 50%;
    background: #243b55;
    color: white;
    font-size: 25px;
    cursor: pointer;
    display: none;
    z-index: 1000;
`;

window.addEventListener("scroll", function() {
    topButton.style.display =
        window.scrollY > 300 ? "block" : "none";
});

topButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// 6. Website Loaded
console.log("Stationery Store Website Loaded Successfully!");


// 7. Contact Section

const contactSection = document.querySelector("#contact");

contactSection.innerHTML = `
    <h2>Contact Us</h2>

    <p>Visit our store or contact us online.</p>

    <div class="contact-container">

        <div class="contact-card">
            <h3>📧 Email</h3>
            <p>Contact us through email.</p>
            <a href="mailto:your@email.com">
                Send Email
            </a>
        </div>

        <div class="contact-card">
            <h3>📱 WhatsApp</h3>
            <p>Chat with us on WhatsApp.</p>
            <a href="https://wa.me/923001234567" target="_blank">
                WhatsApp Us
            </a>
        </div>

        <div class="contact-card">
            <h3>📍 Our Location</h3>
            <p>Find our stationery store on Google Maps.</p>
            <a href="https://www.google.com/maps/search/?api=1&query=YOUR+SHOP+LOCATION" target="_blank">
                View Location
            </a>
        </div>

    </div>
`;

