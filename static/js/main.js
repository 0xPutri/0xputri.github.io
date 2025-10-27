// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Simple typing effect for the home section
const welcomeText = "Welcome to the digital realm of Putri Ayaka Kirana.";
const pElement = document.querySelector("#home p");
pElement.textContent = "";
let i = 0;

function typeWriter() {
    if (i < welcomeText.length) {
        pElement.textContent += welcomeText.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}

// Blinking cursor for the CTA button
const cta = document.querySelector('.cta-button');
if (cta) {
    setInterval(() => {
        cta.style.visibility = (cta.style.visibility === 'hidden' ? 'visible' : 'hidden');
    }, 500);
}


// Start typing effect after a delay
setTimeout(typeWriter, 500);

// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();