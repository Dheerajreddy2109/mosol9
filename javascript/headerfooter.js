// load animation start
window.addEventListener("load", function() {
  setTimeout(() => {
      
      document.querySelector("body").style.opacity = "1";
  }, 500); // Adjust delay if needed
});
// load animation End










// popup start
const openPopup = document.querySelector('.open-popup');
const popupOverlay = document.querySelector('.popup-overlay');
const popupClose = document.querySelector('.popup-close');
const popupContainer = document.querySelector('.popup-container');

openPopup.addEventListener('click', () => {
  popupOverlay.style.opacity = '1';
  popupOverlay.style.visibility = 'visible';
  popupOverlay.style.animation = 'fadeInOverlay 0.5s forwards';
  popupOverlay.style.display = 'flex';

  popupContainer.style.opacity = '1';
  popupContainer.style.transform = 'translateY(0%)';
  popupContainer.style.animation = 'fadeIn 0.8s forwards';
});

popupClose.addEventListener('click', () => {
  popupContainer.style.animation = 'fadeOut 0.8s forwards';
  popupOverlay.style.animation = 'fadeOutOverlay 0.5s forwards';

  setTimeout(() => {
    popupOverlay.style.opacity = '0';
    popupOverlay.style.visibility = 'hidden';
    popupContainer.style.opacity = '0';
    popupContainer.style.transform = 'translateY(-150%)';
  }, 800); // Wait for animation to finish before hiding
});

popupOverlay.addEventListener('click', (e) => {
  if (e.target === popupOverlay) {
    popupContainer.style.animation = 'fadeOut 0.8s forwards';
    popupOverlay.style.animation = 'fadeOutOverlay 0.5s forwards';

    setTimeout(() => {
      popupOverlay.style.opacity = '0';
      popupOverlay.style.visibility = 'hidden';
      popupContainer.style.opacity = '0';
      popupContainer.style.transform = 'translateY(-150%)';
    }, 800);
  }
});


// popup fade animation 
function triggerFlash(event) {
  const flash = document.querySelector('.flash');
  const container = event.target;
  const rect = container.getBoundingClientRect();
  const popsocialsul = document.querySelector(".pop-socials-ul")

  // Position the flash exactly where the container is
  flash.style.left = `${rect.left + rect.width / 2}px`;
  flash.style.top = `${rect.top + rect.height / 2}px`;

  // Activate the effect
  flash.classList.add('active');
  
  popsocialsul.classList.add("active")
  

  setTimeout(() => {
      window.location.href = "./projects.html"; // Change to your target page
  }, 800); // Redirect after animation
}



// popup End







// icon color change section start

// document.addEventListener("DOMContentLoaded", () => {
//     const icons = document.querySelectorAll(".hamburgericon");
//     const sections = document.querySelectorAll(".background-video-section ,.project-section, .spider-img,.project-carousle-section,.carousel");
  
//     function checkIntersection() {
//       icons.forEach((icon) => {
//         let isTouching = false;
  
//         sections.forEach((section) => {
//           const iconRect = icon.getBoundingClientRect();
//           const sectionRect = section.getBoundingClientRect();
  
//           if (
//             iconRect.bottom >= sectionRect.top &&
//             iconRect.top <= sectionRect.bottom
//           ) {
//             isTouching = true;
//           }
//         });
  
//         if (isTouching) {
//           icon.style.color = "#FFD900"; // Change color when overlapping
//         } else {
//           icon.style.color = ""; // Reset color
//         }
//       });
//     }
  
//     checkIntersection();
//     window.addEventListener("scroll", checkIntersection);
//   });
  
  // icon color change section end
  
  





    






  



  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target); // Only animate once
      }
    });
  });
  
  document.querySelectorAll('.textanimation').forEach(el => {
    observer.observe(el);
  });
  



  


  const textElement = document.getElementById('typing-text');
  const textToType = "Lorem Ipsum.";
  let index = 0;
  
  function typeText() {
      if (index < textToType.length) {
          textElement.textContent += textToType.charAt(index);
          index++;
          setTimeout(typeText, 100); // Adjust typing speed here (in milliseconds)
      } else {
          // Reset the text and start over
          setTimeout(() => {
              textElement.textContent = ""; // Clear the text
              index = 0; // Reset the index
              typeText(); // Start typing again
          }, 1000); // Delay before restarting (in milliseconds)
      }
  }
  
  // Start the typing animation
  typeText();

