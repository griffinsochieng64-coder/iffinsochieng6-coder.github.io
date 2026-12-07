// 1. MOBILE MENU TOGGLE (Interactive Feature)
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 2. FORM VALIDATION
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('form-status');

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page reload
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (name === '' || email === '' || message === '') {
        formStatus.textContent = "Error: All fields are required.";
        formStatus.style.color = "red";
    } else if (!email.includes('@')) {
        formStatus.textContent = "Error: Please enter a valid email address.";
        formStatus.style.color = "red";
    } else {
        formStatus.textContent = "Success! Message sent.";
        formStatus.style.color = "green";
        form.reset(); // Clear form
    }
});
