// script.js

// Select Elements
const images = document.querySelectorAll('.gallery-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const closeBtn = document.querySelector('.close');
const darkModeBtn = document.getElementById('darkModeBtn');
const searchBox = document.getElementById('searchBox');

// ============================
// Lightbox Popup
// ============================
images.forEach(img => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'flex';
    lightboxImg.src = img.src;
  });
});

// Close Lightbox
closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

// Close Lightbox when clicking outside image
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
  }
});

// ============================
// Dark Mode Toggle
// ============================
darkModeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// ============================
// Search Filter
// ============================
searchBox.addEventListener('keyup', () => {
  const searchValue = searchBox.value.toLowerCase();
  const items = document.querySelectorAll('.gallery-item');

  items.forEach(item => {
    const caption = item.querySelector('.caption').textContent.toLowerCase();

    if (caption.includes(searchValue)) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
});

// ============================
// Category Filter
// ============================
function filterImages(category) {
  const items = document.querySelectorAll('.gallery-item');

  items.forEach(item => {
    if (category === 'all' || item.classList.contains(category)) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

// ============================
// Auto Slideshow Highlight
// ============================
let currentSlide = 0;

function autoSlide() {
  const items = document.querySelectorAll('.gallery-item');

  items.forEach(item => {
    item.style.opacity = '0.6';
  });

  items[currentSlide].style.opacity = '1';

  currentSlide++;

  if (currentSlide >= items.length) {
    currentSlide = 0;
  }
}

setInterval(autoSlide, 3000);

// ============================
// Auto Add Download Buttons
// ============================
images.forEach(img => {
  const downloadBtn = document.createElement('a');

  downloadBtn.href = img.src;
  downloadBtn.download = 'gallery-image';
  downloadBtn.textContent = 'Download';
  downloadBtn.classList.add('download-btn');

  img.parentElement.appendChild(downloadBtn);
});