// Password Generator Script

// DOM Elements
const passwordDisplay = document.getElementById('password-display');
const copyBtn = document.getElementById('copy-btn');
const lengthSlider = document.getElementById('length-slider');
const lengthVal = document.getElementById('length-val');
const uppercaseCheckbox = document.getElementById('uppercase');
const lowercaseCheckbox = document.getElementById('lowercase');
const numbersCheckbox = document.getElementById('numbers');
const symbolsCheckbox = document.getElementById('symbols');
const generateBtn = document.getElementById('generate-btn');
const strengthBar = document.getElementById('strength-bar');
const strengthText = document.getElementById('strength-text');

// Character sets
const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
const numberChars = '0123456789';
const symbolChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';

// Update length display
lengthSlider.addEventListener('input', () => {
    lengthVal.textContent = lengthSlider.value;
});

// Generate password function
function generatePassword() {
    let chars = '';
    if (uppercaseCheckbox.checked) chars += uppercaseChars;
    if (lowercaseCheckbox.checked) chars += lowercaseChars;
    if (numbersCheckbox.checked) chars += numberChars;
    if (symbolsCheckbox.checked) chars += symbolChars;

    if (chars === '') {
        passwordDisplay.textContent = 'Selecione pelo menos uma opção';
        return;
    }

    let password = '';
    const length = parseInt(lengthSlider.value);
    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    passwordDisplay.textContent = password;
    updateStrength(password);
}

// Update password strength
function updateStrength(password) {
    let score = 0;
    const length = password.length;

    // Length score
    if (length >= 12) score += 2;
    else if (length >= 8) score += 1;

    // Character variety score
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSymbol = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password);

    if (hasUpper) score += 1;
    if (hasLower) score += 1;
    if (hasNumber) score += 1;
    if (hasSymbol) score += 1;

    // Update UI
    let strength, color, width;
    if (score <= 2) {
        strength = 'Fraca';
        color = 'bg-red-500';
        width = '1/3';
    } else if (score <= 4) {
        strength = 'Média';
        color = 'bg-yellow-500';
        width = '2/3';
    } else {
        strength = 'Forte';
        color = 'bg-green-500';
        width = 'full';
    }

    strengthText.textContent = strength;
    strengthText.className = `text-xs font-bold uppercase ${color.replace('bg-', 'text-')}`;
    strengthBar.className = `h-full ${color} ${width} transition-all duration-500`;
}

// Copy to clipboard
copyBtn.addEventListener('click', async () => {
    const password = passwordDisplay.textContent;
    if (password && password !== 'Selecione pelo menos uma opção') {
        try {
            await navigator.clipboard.writeText(password);
            // Visual feedback
            copyBtn.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
            `;
            setTimeout(() => {
                copyBtn.innerHTML = `
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                `;
            }, 2000);
        } catch (err) {
            console.error('Failed to copy: ', err);
        }
    }
});

// Generate on button click
generateBtn.addEventListener('click', generatePassword);

// Generate initial password
generatePassword();