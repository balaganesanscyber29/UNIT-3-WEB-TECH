// Typewriter only for home page
const typing = document.getElementById("typing");

if (typing) {
    const text = "Experience the Best College Life!";
    let i = 0;

    function typeEffect() {
        if (i < text.length) {
            typing.textContent += text.charAt(i);
            i++;
            setTimeout(typeEffect, 70);
        }
    }
    typeEffect();
}

// Contact form validation
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message");

        if (name === "" || email === "") {
            message.textContent = "Please fill all fields!";
            message.style.color = "red";
        } else {
            message.textContent = "Form submitted successfully!";
            message.style.color = "green";
            form.reset();
        }
    });
}
// DARK MODE TOGGLE
const toggle = document.getElementById("darkToggle");

if (toggle) {
    toggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });
}

// SHRINK HEADER ON SCROLL
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("shrink");
    } else {
        header.classList.remove("shrink");
    }
});
// Scroll reveal for all <p> tags
const paragraphs = document.querySelectorAll("p");

paragraphs.forEach(p => {
    p.classList.add("reveal");
});

function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const revealPoint = 100;

        if (elementTop < windowHeight - revealPoint) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);