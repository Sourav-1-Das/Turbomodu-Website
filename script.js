// 1. Navigation Bar Scroll Effect
// This changes the style of the navbar when the user scrolls down
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    
    // If the page is scrolled down more than 50 pixels, add the 'scrolled' class
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        // Otherwise, remove it so it goes back to default
        navbar.classList.remove('scrolled');
    }
});

// 2. Interactive Button Alert
// This demonstrates how JS handles user clicks
const contactButton = document.getElementById('contactBtn');

contactButton.addEventListener('click', function() {
    alert("Thank you for your interest in Turmobdus! Our team will reach out to you shortly.");
});