// Smooth scroll to section by ID
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Debug message to confirm script is loaded
console.log("Portfolio loaded");

// =========================
// Reviews Section Carousel
// =========================

// Review data
const reviews = [
  {
    name: "Christian Leo Cereno",
    username: "@leo69",
    text: `"A consistent and passionate on his work"`,
    img: "img/p1.jpg"
  },
  {
    name: "Jericson Tuazon",
    username: "@sonzon",
    text: "Your work shows great creativity and attention to detail.",
    img: "img/p2.jpg"
  },
  {
    name: "Inigo Edrian Guido",
    username: "@choi123",
    text: "Your dedication is impressive and inspiring.",
    img: "img/p3.jpg"
  }
];

let currentReview = 0;

/**
 * Render a single review into the slide container
 * @param {number} index - index of the review to display
 */
function showReview(index) {
  const review = reviews[index];
  const slide = document.getElementById("reviewSlide");

  slide.innerHTML = `
    <div class="review-header">
      <img src="${review.img}" class="profile-pic" alt="${review.name}">
      <div>
        <strong>${review.name}</strong><br>
        <span>${review.username}</span>
      </div>
    </div>
    <p>${review.text}</p>
  `;
}

/**
 * Change the current review based on direction
 * @param {number} direction - 1 for next, -1 for previous
 */
function changeReview(direction) {
  currentReview += direction;

  // Wrap around if out of bounds
  if (currentReview < 0) {
    currentReview = reviews.length - 1;
  } else if (currentReview >= reviews.length) {
    currentReview = 0;
  }

  showReview(currentReview);
}

// Initialize first review when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  showReview(currentReview);
});
function openVideoModal() {
  document.getElementById('videoModal').style.display = 'block';
}

function closeVideoModal() {
  document.getElementById('videoModal').style.display = 'none';
}
