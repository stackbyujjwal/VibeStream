// Function to handle Modal Opening with GSAP animation
function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevents scrolling behind the modal
        
        // Premium pop-up animation
        gsap.from("#" + id + " .glass", { 
            duration: 0.5, 
            scale: 0.8, 
            opacity: 0, 
            y: 30,
            ease: "back.out(1.5)" 
        });
    }
}

// Function to handle Modal Closing
function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        // Fade out animation before removing class
        gsap.to("#" + id + " .glass", {
            duration: 0.3,
            scale: 0.9,
            opacity: 0,
            y: 20,
            ease: "power2.in",
            onComplete: () => {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto'; // Re-enable scrolling
                // Reset styling for next time it opens
                gsap.set("#" + id + " .glass", { clearProps: "all" }); 
            }
        });
    }
}

// Function to toggle the visibility of the "Hidden Features"
function toggleFeatures() {
    const hiddenFeatures = document.querySelectorAll('.extra-feature');
    const btnText = document.querySelector('#seeMoreBtn span');
    const icon = document.getElementById('seeMoreIcon');
    
    let isHidden = hiddenFeatures[0].classList.contains('hidden');

    if (isHidden) {
        // SHOW FEATURES
        hiddenFeatures.forEach((feature, index) => {
            feature.classList.remove('hidden');
            // Staggered smooth reveal animation
            gsap.fromTo(feature, 
                { opacity: 0, y: 30, scale: 0.95 },
                { opacity: 1, y: 0, scale: 1, duration: 0.5, delay: index * 0.1, ease: "back.out(1.2)" }
            );
        });
        btnText.innerText = "Hide Extra Features";
        icon.style.transform = "rotate(180deg)";
    } else {
        // HIDE FEATURES
        hiddenFeatures.forEach(feature => {
            feature.classList.add('hidden');
        });
        btnText.innerText = "Explore All Hidden Features";
        icon.style.transform = "rotate(0deg)";
        
        // Smooth scroll back to the features header so the user doesn't lose context
        document.getElementById('features').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Initial Page Load Animations (Hero Section)
document.addEventListener("DOMContentLoaded", () => {
    // Nav bar drop down
    gsap.from("nav", { duration: 0.8, y: -30, opacity: 0, ease: "power3.out" });
    
    // Hero text reveal
    gsap.from("#home h1", { duration: 1, opacity: 0, y: 40, delay: 0.2, ease: "back.out(1.2)" });
    gsap.from("#home p", { duration: 1, opacity: 0, y: 20, delay: 0.5 });
    
    // Hero buttons pop
    gsap.from("#home .flex-col button, #home .flex-col a", { 
        duration: 0.8, 
        opacity: 0, 
        scale: 0.9, 
        delay: 0.7, 
        stagger: 0.2, 
        ease: "power2.out" 
    });
});
