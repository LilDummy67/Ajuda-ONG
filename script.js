const slide = document.querySelector(".carousel-slide");
const images = document.querySelectorAll(".carousel-slide img");

const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let counter = 0;

function showSlide() {
  if (counter < 0) counter = images.length - 1;
  if (counter >= images.length) counter = 0;
  slide.style.transform = `translateX(${-counter * 100}%)`;
}

nextBtn.addEventListener("click", () => {
  counter++;
  showSlide();
});

prevBtn.addEventListener("click", () => {
  counter--;
  showSlide();
});

// Passa automaticamente a cada 5s
setInterval(() => {
  counter++;
  showSlide();
}, 5000);
