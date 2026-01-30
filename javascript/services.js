// Service: Select all eye elements
let eye_ref = document.querySelectorAll(".eye");

// Service: Define events for mouse and touch devices
let events = ["mousemove", "touchmove"];

// Service: Check if the device is a touch device
function isTouchDevice() {
  try {
    document.createEvent("TouchEvent");
    return true;
  } catch (e) {
    return false;
  }
}

// Service: Add event listeners for both mouse and touch events
events.forEach((eventType) => {
  document.body.addEventListener(eventType, (event) => {
    eye_ref.forEach((eye) => {
      // Service: Get the center position of the eye
      let eyeX = eye.getBoundingClientRect().left + eye.clientWidth / 2;
      let eyeY = eye.getBoundingClientRect().top + eye.clientHeight / 2;

      // Service: Get the cursor/touch position
      var x = !isTouchDevice() ? event.clientX : event.touches[0].clientX;
      var y = !isTouchDevice() ? event.clientY : event.touches[0].clientY;

      // Service: Calculate the angle between the eye and the cursor
      let radian = Math.atan2(x - eyeX, y - eyeY);

      // Service: Convert radians to degrees and rotate the eye
      let rotationDegrees = radian * (180 / Math.PI) * -1 + 180;
      eye.style.transform = "rotate(" + rotationDegrees + "deg)";
    });
  });
});









document.addEventListener("DOMContentLoaded", function () {
  const images = document.querySelectorAll(".scalling-image");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate");
          observer.unobserve(entry.target); // Stop observing after animation
        }
      });
    },
    {
      threshold: 1, // Trigger when 40% of the element is visible
    }
  );

  images.forEach((image) => {
    observer.observe(image);
  });
});