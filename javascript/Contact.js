document.addEventListener('DOMContentLoaded', function() {
    const formGroups = document.querySelectorAll('.form-group');

    formGroups.forEach(group => {
        const input = group.querySelector('input, select, textarea');
        const label = group.querySelector('label');

        input.addEventListener('focus', () => {
            label.style.top = '-10px';
            label.style.left = '10px';
            label.style.fontSize = '0.8rem';
            label.style.color = '#ffdd00'; /* Yellow label on focus */
            label.style.backgroundColor = '#000'; /* Black background */
        });

        input.addEventListener('blur', () => {
            if (!input.value) {
                label.style.top = '10px';
                label.style.left = '10px';
                label.style.fontSize = '1rem';
                label.style.color = '#999';
                label.style.backgroundColor = 'transparent'; /* Transparent background */
            }
        });

        // Initialize labels for pre-filled fields
        if (input.value) {
            label.style.top = '-10px';
            label.style.left = '10px';
            label.style.fontSize = '0.8rem';
            label.style.color = '#ffdd00';
            label.style.backgroundColor = '#000';
        }
    });

    // Dropdown animation
    const dropdown = document.getElementById('service');
    dropdown.addEventListener('change', () => {
        dropdown.style.animation = 'dropdownAnimation 0.5s ease';
    });
});