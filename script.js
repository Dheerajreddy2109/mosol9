
// bear section start

document.addEventListener("DOMContentLoaded", function () {
  const frameImage = document.getElementById("frameImage");
  const frameContainer = document.getElementById("frameContainer");

  const frames = [
    "./src/Home-imgs/bear/2.png",
    "./src/Home-imgs/bear/7.png",
    "./src/Home-imgs/bear/5.png",
    "./src/Home-imgs/bear/6.png",
    "./src/Home-imgs/bear/4.png",
    "./src/Home-imgs/bear/9.png",
    "./src/Home-imgs/bear/8.png",
    "./src/Home-imgs/bear/10.png",
    "./src/Home-imgs/bear/1.png",
    "./src/Home-imgs/bear/3.png"
  ];

  const totalFrames = frames.length;
  const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
  const speedMultiplier = 10;

  function handleScroll() {
    const scrollY = window.scrollY;
    const scrollPercent = scrollY / documentHeight;
    const frameIndex = Math.min(totalFrames - 1, Math.floor(scrollPercent * totalFrames * speedMultiplier));

    frameImage.src = frames[frameIndex];

    const maxMoveDistance = 350;
    const moveDistance = scrollPercent * maxMoveDistance;

    frameImage.style.transform = `translateX(-${moveDistance}%)`;

    // Hide container if the image has moved fully left
    if (scrollPercent >= 0.52) {
      frameContainer.classList.add("hidden");
    } else {
      frameContainer.classList.remove("hidden");
    }
  }

  let ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  });
});

// bear section End










// scroling text start

document.addEventListener("DOMContentLoaded", function () {
  const scrollContainerParent = document.querySelector(".scroll-container-parent");
  const text = document.querySelector(".text");
  const spiderRotate = document.getElementById("spiderRotate");

  if (!text || !spiderRotate || !scrollContainerParent) return;

  const textWidth = text.scrollWidth;
  const viewportWidth = window.innerWidth;
  const scrollRange = scrollContainerParent.offsetHeight - window.innerHeight;

  function updateAnimation() {
    const scrollTop = window.scrollY;

    // Calculate horizontal movement for text
    const translateX = Math.max(
      -textWidth + viewportWidth,
      -(scrollTop / scrollRange) * (textWidth - viewportWidth) 
    );
    text.style.transform = `translateX(${translateX}px)`;

    // Spider image animation
    const spiderRect = spiderRotate.getBoundingClientRect();
    const spiderCenterX = spiderRect.left + spiderRect.width / 3.3;
    const viewportCenterX = viewportWidth / 3.3;
    const distanceFromCenter = Math.abs(spiderCenterX - viewportCenterX);

    if (distanceFromCenter < viewportWidth / 3.3) {
      let scaleFactor = 1 + scrollTop / 150;
      scaleFactor = Math.min(scaleFactor, 20);
      let rotationAngle = scrollTop / 20;
      rotationAngle = Math.min(rotationAngle, 360);
      spiderRotate.style.transform = `scale(${scaleFactor}) rotate(${rotationAngle}deg)`;
    } else {
      spiderRotate.style.transform = "scale(1) rotate(0deg)";
    }

    // Adjust container height for smooth transitions
    scrollContainerParent.style.height = (Math.abs(translateX) >= textWidth - viewportWidth) ? "550vh" : "550vh";

    requestAnimationFrame(updateAnimation);
  }

  // Start the animation loop
  requestAnimationFrame(updateAnimation);
});

//   scrolling text end










// hover video play section start
const videos = document.querySelectorAll('.hover-video');

videos.forEach(video => {
  video.addEventListener('mouseenter', () => {
    video.play();
  });

  video.addEventListener('mouseleave', () => {
    video.pause();
  });
}); 
// hover video play section End






// bomb clicking start


document.addEventListener("DOMContentLoaded", () => {
  const clickimg = document.getElementById("clickimg");
  const firstimg = document.getElementById("firstimg");
  const secimg = document.getElementById("secimg");
  const thirdimg = document.getElementById("thirdimg");

  const initializeImages = () => {
    [firstimg, secimg, thirdimg].forEach(img => {
      img.style.position = "absolute";
      img.style.opacity = "0";
    });

    firstimg.style.left = "-200px";
    firstimg.style.bottom = "-200px";

    secimg.style.right = "-200px";
    secimg.style.bottom = "-200px";

    thirdimg.style.left = "50%";
    thirdimg.style.transform = "translateX(-50%)";
    thirdimg.style.bottom = "-200px";
  };

  const applyAnimation = (img, animationName, duration) => {
    img.style.animation = `${animationName} ${duration}s forwards`;
    img.style.opacity = "1";
  };

  const resetImages = () => {
    firstimg.style.animation = "";
    secimg.style.animation = "";
    thirdimg.style.animation = "";
    firstimg.style.left = "-200px";
    secimg.style.right = "-200px";
    thirdimg.style.bottom = "-200px";
    firstimg.style.opacity = "0";
    secimg.style.opacity = "0";
    thirdimg.style.opacity = "0";
  };

  clickimg.addEventListener("click", () => {
    applyAnimation(firstimg, "moveBottomLeftToTopRight", 4.5);
    applyAnimation(secimg, "moveBottomRightToTopLeft", 4.5);
    applyAnimation(thirdimg, "moveBottomCenterToTopCenter", 4.5);

    setTimeout(resetImages, 3600);
  });

  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    @keyframes moveBottomLeftToTopRight {
      0% { transform: translate(-200px, 500px) rotate(0deg); opacity: 1; }
      100% { transform: translate(2400px, -1500px) rotate(360deg); opacity: 1; }
    }
    @keyframes moveBottomRightToTopLeft {
      0% { transform: translate(500px, 500px) rotate(0deg); opacity: 1; }
      100% { transform: translate(-2500px, -1000px) rotate(360deg); opacity: 1; }
    }
    @keyframes moveBottomCenterToTopCenter {
      0% { transform: translate(0, 500px) rotate(0deg); opacity: 1; }
      100% { transform: translate(0, -1500px) rotate(360deg); opacity: 1; }
    }`;

  document.head.appendChild(styleSheet);
  initializeImages();
});

// bomb clicking End










// project section carousle start



 /*--------------------
Vars
--------------------*/
let progress = 50
let startX = 0
let active = 0
let isDown = false

/*--------------------
Contants
--------------------*/
const speedWheel = 0.02
const speedDrag = -0.1

/*--------------------
Get Z
--------------------*/
const getZindex = (array, index) => (array.map((_, i) => (index === i) ? array.length : array.length - Math.abs(index - i)))

/*--------------------
Items
--------------------*/
const $items = document.querySelectorAll('.carousel-item')
const $cursors = document.querySelectorAll('.cursor')

const displayItems = (item, index, active) => {
  const zIndex = getZindex([...$items], active)[index]
  item.style.setProperty('--zIndex', zIndex)
  item.style.setProperty('--active', (index - active) / $items.length)
}

/*--------------------
Animate
--------------------*/
const animate = () => {
  progress = Math.max(0, Math.min(progress, 100))
  active = Math.floor(progress / 100 * ($items.length - 1))

  $items.forEach((item, index) => displayItems(item, index, active))
}
animate()

/*--------------------
Click on Items
--------------------*/
$items.forEach((item, i) => {
  item.addEventListener('click', () => {
    progress = (i / $items.length) * 100 + 10
    animate()
  })
})

/*--------------------
Handlers
--------------------*/
const handleWheel = e => {
  const wheelProgress = e.deltaY * speedWheel
  progress = progress + wheelProgress
  animate()
}

const handleMouseMove = (e) => {
  if (e.type === 'mousemove') {
    $cursors.forEach(($cursor) => {
      $cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
    })
  }
  if (!isDown) return
  const x = e.clientX || (e.touches && e.touches[0].clientX) || 0
  const mouseProgress = (x - startX) * speedDrag
  progress = progress + mouseProgress
  startX = x
  animate()
}

const handleMouseDown = e => {
  isDown = true
  startX = e.clientX || (e.touches && e.touches[0].clientX) || 0
}

const handleMouseUp = () => {
  isDown = false
}

/*--------------------
Listeners
--------------------*/
// document.addEventListener('mousewheel', handleWheel)
document.addEventListener('mousedown', handleMouseDown)
document.addEventListener('mousemove', handleMouseMove)
document.addEventListener('mouseup', handleMouseUp)
document.addEventListener('touchstart', handleMouseDown)
document.addEventListener('touchmove', handleMouseMove)
document.addEventListener('touchend', handleMouseUp)




// project section carousle End







// typing in loop start 





// typing in loop End




















