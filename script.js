// Wait until the DOM and confetti library are ready
window.addEventListener('DOMContentLoaded', function () {
    // Create a confetti instance using the canvas element
    var confettiCanvas = document.getElementById('confetti-canvas');
    var confettiInstance = confetti.create(confettiCanvas, {
        resize: true,
        useWorker: true
    });

    // Function to launch confetti burst
    function celebrate() {
        // Fire multiple bursts with slight delays for a fuller effect
        confettiInstance({
            particleCount: 120,
            startVelocity: 40,
            spread: 70,
            ticks: 200,
            origin: { y: 0.6 }
        });
        confettiInstance({
            particleCount: 80,
            startVelocity: 30,
            spread: 100,
            ticks: 250,
            origin: { y: 0.6 }
        });
        confettiInstance({
            particleCount: 60,
            startVelocity: 60,
            spread: 55,
            ticks: 150,
            origin: { y: 0.6 }
        });
    }

    // Automatically celebrate on page load
    celebrate();

    // Celebrate again when user clicks button
    var celebrateBtn = document.getElementById('celebrate-btn');
    celebrateBtn.addEventListener('click', function () {
        celebrate();
    });

    // -------------------------------------------------------------
    // Scroll reveal logic
    // Detect when elements with the class .reveal enter the viewport
    // and apply the .active class to trigger their CSS transitions.
    function handleScroll() {
        var reveals = document.querySelectorAll('.reveal');
        reveals.forEach(function (el) {
            var windowHeight = window.innerHeight;
            var elementTop = el.getBoundingClientRect().top;
            var offset = 100; // how far from bottom before triggering
            if (elementTop < windowHeight - offset) {
                el.classList.add('active');
            }
        });
    }
    // Run on page load and on scroll
    handleScroll();
    window.addEventListener('scroll', handleScroll);
});
