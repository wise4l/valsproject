const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const clickSound = document.getElementById("clickSound");

/* YES button */
if (yesBtn) {
  yesBtn.addEventListener("click", () => {
    triggerHaptics();
    window.location.href = "yes.html";
  });
}

/* NO button dodge */
if (noBtn) {
  noBtn.addEventListener("mouseover", moveButton);
  noBtn.addEventListener("touchstart", moveButton);
}

function moveButton() {
  triggerHaptics();
  const x = Math.random() * 160 - 80;
  const y = Math.random() * 160 - 80;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

/* Haptics */
function triggerHaptics() {
  if (navigator.vibrate) {
    navigator.vibrate(15); // Android
  }

  if (clickSound) {
    clickSound.currentTime = 0;
    clickSound.play().catch(() => {});
  }

  document.body.style.transform = "scale(0.995)";
  setTimeout(() => {
    document.body.style.transform = "scale(1)";
  }, 80);
}

/* Polaroid slideshow + swipe */
const slides = document.querySelectorAll(".polaroid .slide");
const polaroid = document.querySelector(".polaroid");
let currentSlide = 0;
let startX = 0;

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove("active"));
  slides[index].classList.add("active");
}

/* Auto play */
if (slides.length > 0) {
  setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }, 3000);
}

/* Swipe */
if (polaroid) {
  polaroid.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
  });

  polaroid.addEventListener("touchend", e => {
    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;

    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        currentSlide = (currentSlide + 1) % slides.length;
      } else {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      }
      showSlide(currentSlide);
    }
  });
}
