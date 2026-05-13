// Generic Modal Control Functions
function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevents background scrolling when modal is open
        // GSAP animation for smooth appearance
        gsap.from("#" + id + " .glass", { 
            duration: 0.6, 
            scale: 0.9, 
            opacity: 0, 
            ease: "back.out(1.7)" 
        });
    }
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Re-enables background scrolling
    }
}

// Initial Loading Animations with GSAP
document.addEventListener("DOMContentLoaded", () => {
    // Nav bar animation
    gsap.from("nav", { duration: 1, y: -50, opacity: 0, ease: "expo.out" });
    
    // Hero heading animation
    gsap.from("#home h1", { duration: 1.2, y: 30, opacity: 0, delay: 0.5, ease: "power4.out" });
});