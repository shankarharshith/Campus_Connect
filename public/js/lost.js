document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('lost-item-form');
    const itemKindSelect = document.getElementById('item-kind');
    const otherItemGroup = document.getElementById('other-item-group');
    const otherItemNameInput = document.getElementById('other-item-name');
    const submitBtn = document.getElementById('submit-btn');

    if (itemKindSelect) {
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
    }

    // --- FORM VALIDATION TO ENABLE/DISABLE SUBMIT BUTTON ---
    const validateForm = () => {
        if (!form) return;

        const requiredInputs = form.querySelectorAll('[required]');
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
