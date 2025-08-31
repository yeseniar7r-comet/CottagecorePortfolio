// Words to type out
const textArray = ["Creative storytelling. "];
const typingElement = document.getElementById("typing");

let textIndex = 0;     
let charIndex = 0;     
let isDeleting = false;

function typeEffect() {
  const currentWord = textArray[textIndex];

  if (isDeleting) {
    typingElement.textContent = currentWord.substring(0, charIndex--);
  } else {
    typingElement.textContent = currentWord.substring(0, charIndex++);
  }

  // Speed settings
  let speed = isDeleting ? 80 : 120;

  if (!isDeleting && charIndex === currentWord.length) {
    // Pause when word is complete
    speed = 1000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    // Move to next word
    isDeleting = false;
    textIndex = (textIndex + 1) % textArray.length;
    speed = 500;
  }

  setTimeout(typeEffect, speed);
}

// Start effect when page loads
document.addEventListener("DOMContentLoaded", typeEffect);
