let currentImageIndex = 0;
let images = [];

function openLightbox(imgElement) {
  const imgSrc = imgElement.src;
  const allImgs = document.querySelectorAll('.gallery-item img');
  images = Array.from(allImgs);
  currentImageIndex = images.findIndex(img => img.src === imgSrc);
  document.getElementById("lightbox").style.display = "flex";
  document.getElementById("lightbox-img").src = imgSrc;
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

function changeImage(direction) {
  currentImageIndex += direction;
  if (currentImageIndex < 0) currentImageIndex = images.length - 1;
  if (currentImageIndex >= images.length) currentImageIndex = 0;
  document.getElementById("lightbox-img").src = images[currentImageIndex].src;
}

function filterImages(category) {
  const items = document.querySelectorAll('.gallery-item');
  items.forEach(item => {
    const match = category === 'all' || item.dataset.category === category;
    item.style.display = match ? 'block' : 'none';
  });
}
