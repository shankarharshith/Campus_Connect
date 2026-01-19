document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('found-item-form');
    const submitBtn = document.getElementById('submit-btn');

    // --- FORM VALIDATION ---
    const validateForm = () => {
        if (!form) return;
        const requiredInputs = form.querySelectorAll('input[required], textarea[required]');

        let allValid = true;
        requiredInputs.forEach(input => {
            if (!input.value.trim()) {
                allValid = false;
            }
        });

        if (submitBtn) {
            submitBtn.disabled = !allValid;
        }
    };

    if (form) {
        form.addEventListener('input', validateForm);
    }
});
