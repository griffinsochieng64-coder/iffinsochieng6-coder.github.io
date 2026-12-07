// 1. MOBILE MENU TOGGLE (Interactive Feature)
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close menu when a link is clicked on mobile
navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
        navLinks.classList.remove('active');
    }
});

// 2. FORM VALIDATION
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('form-status');

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page reload
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validation Logic
    if (name === '' || email === '' || message === '') {
        formStatus.textContent = "Error: All fields are required.";
        formStatus.style.color = "#d32f2f"; // Red
    } else if (!email.includes('@') || !email.includes('.')) {
        formStatus.textContent = "Error: Please enter a valid email address.";
        formStatus.style.color = "#d32f2f"; // Red
    } else {
        formStatus.textContent = "Success! Message validated. (Note: Static site - please email directly using the link below).";
        formStatus.style.color = "#388e3c"; // Green
        form.reset(); // Clear form
    }
});
