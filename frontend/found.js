document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('found-item-form');
    const submitBtn = document.getElementById('submit-btn');
    const requiredInputs = form.querySelectorAll('input[required], textarea[required]');

    // --- FORM VALIDATION ---
    const validateForm = () => {
        let allValid = true;
        requiredInputs.forEach(input => {
            if (!input.value.trim()) {
                allValid = false;
            }
        });
        submitBtn.disabled = !allValid;
    };

    form.addEventListener('input', validateForm);

    // --- FORM SUBMISSION LOGIC (No longer saves data) ---
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        // The code that saved the found item to localStorage has been removed.

        alert("Form submitted! (Data is not saved)"); // Optional
        window.location.href = 'index.html';
    });
    
    // The theme check for localStorage has been removed.
});