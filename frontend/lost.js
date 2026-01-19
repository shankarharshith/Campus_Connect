document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('lost-item-form');
    const itemKindSelect = document.getElementById('item-kind');
    const otherItemGroup = document.getElementById('other-item-group');
    const otherItemNameInput = document.getElementById('other-item-name');
    const submitBtn = document.getElementById('submit-btn');

    // --- LOGIC TO SHOW/HIDE "OTHER" INPUT FIELD ---
    itemKindSelect.addEventListener('change', () => {
        if (itemKindSelect.value === 'Other') {
            otherItemGroup.style.display = 'block';
            otherItemNameInput.required = true;
        } else {
            otherItemGroup.style.display = 'none';
            otherItemNameInput.required = false;
        }
        validateForm();
    });

    // --- FORM VALIDATION TO ENABLE/DISABLE SUBMIT BUTTON ---
    const validateForm = () => {
        const requiredInputs = form.querySelectorAll('[required]');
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
        event.preventDefault(); // Stop the form from submitting the default way
        
        // The code that saved the item to localStorage has been removed.
        // Now, it just redirects.
        
        alert("Form submitted! (Data is not saved)"); // Optional: to show it's working
        window.location.href = 'index.html';
    });

    // The theme check for localStorage has been removed.
});