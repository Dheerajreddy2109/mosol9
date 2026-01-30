// gsap zoom banner start
gsap.timeline({
    scrollTrigger: {
        trigger: ".scrollzoom-wrapper",
        start: "top top",
        end: "+=200%",
        pin: true,
        scrub: true,
    }
})
.to(".scrollzoom-image-container img", {
    scale: 2,
    z: 500,
    transformOrigin: "center center",
    ease: "power1.inOut"
})
.to(".scrollzoom-section.scrollzoom-hero", {
    scale: 1.1,
    transformOrigin: "center center",
    ease: "power2.inOut"
}, "<");
// gsap zoom banner End






// background section start

document.querySelectorAll(".mousetrack").forEach(container => {
    const rocket = container.querySelector(".animation-rocket");
    container.addEventListener("mousemove", (e) => {
        const rect = container.getBoundingClientRect();
        // Calculate mouse position relative to the container
        const x = (e.clientX - rect.left - rect.width / 2) * 0.2; // Adjust multiplier for sensitivity
        const y = (e.clientY - rect.top - rect.height / 2) * 0.2; // Adjust multiplier for sensitivity
        // Apply the transformation
        rocket.style.transform = `translate(${x}px, ${y}px)`;
        // Stop the pre-hover animation
        rocket.style.animation = "none";
    });
    container.addEventListener("mouseleave", () => {
        // Reset the position when the mouse leaves
        rocket.style.transform = "translate(0, 0)";
        // Restart the pre-hover animation
        rocket.style.animation = "float 3s ease-in-out infinite";
    });
  });
  
  
  // background section end