/*
 * Login script for the congratulatory website.
 *
 * This file implements a simple password check entirely on the client side.
 * The clear‑text password is never stored in the code; instead, we store
 * the SHA‑256 hash of the secret phrase.  When the visitor enters their
 * password, we calculate its hash using the SubtleCrypto API and compare
 * it to the stored value.  If it matches, an `authorized` flag is
 * persisted in localStorage and the user is redirected to the main
 * celebration page.
 *
 * WARNING: Client‑side password checks provide only a basic level of
 * security.  Since all code runs in the browser, a determined user can
 * still inspect the scripts and derive the correct password.  This
 * technique is adequate for small personal projects like this one but
 * should not be used to protect sensitive information.
 */

(function() {
    // Replace this value with the SHA‑256 hash of your secret password.
    // Stored SHA‑256 hash of the secret password.  Replace this value
    // whenever you want to change the login word.  The new value was
    // provided by the user.
    const STORED_HASH = '17bf4f3c6655dd406206496f96fe6ca40d9bc148dafb2e84b2b90f27634077e9';

    // Utility to convert ArrayBuffer to hex string
    function bufferToHex(buffer) {
        const bytes = new Uint8Array(buffer);
        const hex = Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
        return hex;
    }

    // Handle form submission
    document.addEventListener('DOMContentLoaded', function() {
        const form = document.getElementById('login-form');
        const passwordInput = document.getElementById('password');
        const errorDiv = document.getElementById('error');
		const errMsg = [
		'شوفي كلمة السر دولتك بس مغير حرف واحد فيها لو ما عرفتي تبقين ذكية مرررة.', 
		'تلميح كلمة السر شيء دائما نكرره.', 
		'يا غبييية كلمة السر شي عن دولتك.', 
		'لك كلمة السر اسم دولتك كيف انا اقولها.', 
		'فكري زين يا بنتتتتتت!!'
		]
		let errTimes = 0
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            const text = passwordInput.value;
            // Encode the input and compute its SHA‑256 hash
            const encoder = new TextEncoder();
            const data = encoder.encode(text);
            const hashBuffer = await crypto.subtle.digest('SHA-256', data);
            const hashHex = bufferToHex(hashBuffer);
            // Compare computed hash with stored hash
            if (hashHex === STORED_HASH) {
                // Store authorization flag and redirect
                localStorage.setItem('authorized', 'true');
                window.location.href = 'index.html';
            } else {
				errTimes += 1
                // Show error message and trigger a shake animation on the form
                errorDiv.style.display = 'block';
				errorDiv.innerHTML = errMsg[errTimes % errMsg.length]
                passwordInput.value = '';
                passwordInput.focus();
                const container = document.querySelector('.login-container');
                // Add shake class to trigger CSS animation
                container.classList.add('shake');
                // Remove the class after the animation completes (600ms)
                setTimeout(() => {
                    container.classList.remove('shake');
                }, 600);
            }
        });
    });
})();