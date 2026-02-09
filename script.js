// Valentine's Day Page Script
console.log("💕 Page Saint-Valentin chargée avec amour! 💕");

// Get elements
const btnYes = document.getElementById("btnYes");
const btnNo = document.getElementById("btnNo");
const successModal = document.getElementById("successModal");
const heartsContainer = document.getElementById("heartsContainer");
const confirmationText = document.getElementById("confirmationText");

// Track state
let phase = 1; // Phase 1 = first question, Phase 2 = "tu t'es trompé" with shake, Phase 3 = "je suis vexé" with button swap, Phase 4 = "es-tu sûr?" with escaping button
let noHoverCount = 0;
let hoverTimer = null;

// Yes button - Show success modal (works in all phases)
btnYes.addEventListener("click", () => {
  successModal.classList.add("active");
  createConfettiHearts();

  // Celebrate with more hearts!
  for (let i = 0; i < 30; i++) {
    setTimeout(() => createFloatingHeart(), i * 100);
  }
});

// No button - Click progresses through phases
btnNo.addEventListener("click", () => {
  if (phase === 1) {
    // Move to Phase 2
    phase = 2;
    confirmationText.textContent = "Je pense que tu t'es trompé de bouton";
    confirmationText.classList.add("show");

    // Activate shake animation for phase 2
    btnNo.classList.add("phase-2");

    // Add a little shake to the question
    document.querySelector(".question-title").style.animation = "shake 0.5s";
    setTimeout(() => {
      document.querySelector(".question-title").style.animation =
        "pulse 2s ease-in-out infinite";
    }, 500);
  } else if (phase === 2) {
    // Move to Phase 3
    phase = 3;
    confirmationText.textContent = "Euh je suis vexé là";

    // Remove shake animation for phase 3
    btnNo.classList.remove("phase-2");

    // Add another shake
    document.querySelector(".question-title").style.animation = "shake 0.5s";
    setTimeout(() => {
      document.querySelector(".question-title").style.animation =
        "pulse 2s ease-in-out infinite";
    }, 500);
  } else if (phase === 3) {
    // Move to Phase 4
    phase = 4;
    confirmationText.textContent =
      "Tu sais que tu es coincée avec moi hein ? Pas d'échappatoire ici !";

    // Add another shake
    document.querySelector(".question-title").style.animation = "shake 0.5s";
    setTimeout(() => {
      document.querySelector(".question-title").style.animation =
        "pulse 2s ease-in-out infinite";
    }, 500);
  }
});

// No button - Phase 3: Swap positions after 0.3s hover
btnNo.addEventListener("mouseenter", () => {
  if (phase === 3) {
    // Start timer to swap buttons after 0.3s
    hoverTimer = setTimeout(() => {
      swapButtons();
    }, 300);
  } else if (phase === 4) {
    // Phase 4: Hover makes it escape!
    noHoverCount++;

    // Make the button smaller each time
    const currentSize = 24 - noHoverCount * 2;
    const currentPadding = 18 - noHoverCount * 2;

    if (currentSize > 10) {
      btnNo.style.fontSize = currentSize + "px";
      btnNo.style.padding = currentPadding + "px " + currentPadding * 2 + "px";
    }

    // Move the button to a random position
    const container = document.querySelector(".valentine-container");
    const containerRect = container.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();

    const maxX = containerRect.width - btnRect.width - 100;
    const maxY = containerRect.height - btnRect.height - 100;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    btnNo.style.position = "fixed";
    btnNo.style.left = randomX + "px";
    btnNo.style.top = randomY + "px";
    btnNo.style.transition = "all 0.3s ease";

    // Make "Yes" button bigger with each "No" hover
    const currentYesSize = 24 + noHoverCount * 1.5;
    const currentYesPadding = 18 + noHoverCount * 1.5;

    btnYes.style.fontSize = currentYesSize + "px";
    btnYes.style.padding =
      currentYesPadding + "px " + currentYesPadding * 2.5 + "px";
    btnYes.style.transition = "all 0.3s ease";
  }
});

// Clear timer when mouse leaves
btnNo.addEventListener("mouseleave", () => {
  if (phase === 3 && hoverTimer) {
    clearTimeout(hoverTimer);
    hoverTimer = null;
  }
});

// Function to swap button positions
function swapButtons() {
  const container = document.querySelector(".buttons-container");
  const yesBtn = btnYes;
  const noBtn = btnNo;

  // Get the parent and swap the order
  if (container.firstElementChild === yesBtn) {
    container.appendChild(yesBtn);
  } else {
    container.insertBefore(yesBtn, noBtn);
  }
}

// Click on modal to close it
successModal.addEventListener("click", () => {
  successModal.classList.remove("active");
});

// Create floating hearts background
function createFloatingHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = ["❤️", "💕", "💖", "💗", "💓", "💝"][
    Math.floor(Math.random() * 6)
  ];
  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";
  heart.style.animationDuration = Math.random() * 5 + 8 + "s";
  heart.style.animationDelay = Math.random() * 5 + "s";

  heartsContainer.appendChild(heart);

  // Remove heart after animation
  setTimeout(() => {
    heart.remove();
  }, 15000);
}

// Create continuous floating hearts
setInterval(createFloatingHeart, 1000);

// Initial hearts
for (let i = 0; i < 10; i++) {
  setTimeout(createFloatingHeart, i * 500);
}

// Confetti hearts when "Yes" is clicked
function createConfettiHearts() {
  const colors = ["❤️", "💕", "💖", "💗", "💓", "💝", "💘", "💟"];

  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.style.position = "fixed";
      heart.style.left = "50%";
      heart.style.top = "50%";
      heart.style.fontSize = Math.random() * 30 + 20 + "px";
      heart.innerHTML = colors[Math.floor(Math.random() * colors.length)];
      heart.style.zIndex = "10000";
      heart.style.pointerEvents = "none";

      const angle = (Math.PI * 2 * i) / 50;
      const velocity = Math.random() * 300 + 200;

      document.body.appendChild(heart);

      let posX = 0;
      let posY = 0;
      let velocityX = Math.cos(angle) * velocity;
      let velocityY = Math.sin(angle) * velocity;

      const animate = () => {
        posX += velocityX * 0.016;
        posY += velocityY * 0.016;
        velocityY += 500 * 0.016; // Gravity

        heart.style.transform = `translate(${posX}px, ${posY}px) rotate(${posX}deg)`;
        heart.style.opacity = Math.max(0, 1 - posY / 500);

        if (posY < 1000) {
          requestAnimationFrame(animate);
        } else {
          heart.remove();
        }
      };

      animate();
    }, i * 30);
  }
}

// Add hover effect to polaroids
document.querySelectorAll(".polaroid").forEach((polaroid) => {
  polaroid.addEventListener("mouseenter", function () {
    this.style.transform =
      this.style.transform.replace(/rotate\([^)]+\)/, "") + " scale(1.05)";
    this.style.zIndex = "25";
  });

  polaroid.addEventListener("mouseleave", function () {
    this.style.transform = this.style.transform.replace(" scale(1.05)", "");
    this.style.zIndex = "";
  });
});

// Add ripple effect to buttons
document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("click", function (e) {
    const ripple = document.createElement("span");
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    ripple.style.position = "absolute";
    ripple.style.borderRadius = "50%";
    ripple.style.background = "rgba(255, 255, 255, 0.6)";
    ripple.style.transform = "scale(0)";
    ripple.style.animation = "ripple 0.6s ease-out";
    ripple.style.pointerEvents = "none";

    this.style.position = "relative";
    this.style.overflow = "hidden";
    this.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});

// Add ripple animation
const style = document.createElement("style");
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log("✨ Toutes les animations sont prêtes! Bonne Saint-Valentin! ✨");
