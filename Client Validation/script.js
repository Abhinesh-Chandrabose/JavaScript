// Select Elements
const form = document.getElementById('email-form');
const emailInput = document.getElementById('email-input');
const messageParagraph = document.getElementById('error-message');

// Add submit Listener
form.addEventListener('submit', function(event) {
    // Prevent Default behavior (page reload)
    event.preventDefault();

    const emailValue = emailInput.value;
    console.log("Current input value:", emailValue);

    // Reset previous classes to ensure clean state
    messageParagraph.classList.remove('error', 'success');

    // Validation Logic
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailValue === "") {
        messageParagraph.innerText = "Email is required.";
        messageParagraph.classList.add('error');
    } else if (!emailPattern.test(emailValue)) {
        messageParagraph.innerText = "Please enter a valid email address.";
        messageParagraph.classList.add('error');
    } else {
        messageParagraph.innerText = "Form submitted successfully!";
        messageParagraph.classList.add('success');
    }
});