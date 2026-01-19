document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const requestsContainer = document.getElementById('requests-container');
    const foundRequestsContainer = document.getElementById('found-requests-container');

    // --- THEME TOGGLER (No longer saves preference) ---
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            themeToggle.textContent = '🌙';
        } else {
            themeToggle.textContent = '☀️';
        }
    });

    // --- DISPLAY LOST ITEMS (Will always be empty on page load) ---
    // The line reading from localStorage is gone.
    requestsContainer.innerHTML = '<p>No lost items reported yet.</p>';


    // --- DISPLAY FOUND ITEMS (Will always be empty on page load) ---
    // The line reading from localStorage is gone.
    foundRequestsContainer.innerHTML = '<p>No found items reported yet.</p>';
});