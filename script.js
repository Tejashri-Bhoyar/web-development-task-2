// Reveal animation on scroll
function reveal() {
    const elements = document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right"
    );

    elements.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 120;

        if (elementTop < windowHeight - elementVisible) {
            el.classList.add("active");
        }
    });
}

// Run on load
window.addEventListener("load", reveal);

// Run on scroll
window.addEventListener("scroll", reveal);
if (elementTop < windowHeight - elementVisible) {
    el.classList.add("active");
} else {
    el.classList.remove("active");
}
