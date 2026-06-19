const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

const headlines = [
  "US leaders announce new economic and security partnership in the Indo-Pacific region.",
  "Markets climb as technology stocks lead early gains.",
  "Severe weather alerts issued across parts of the Midwest.",
  "World leaders call for renewed diplomatic talks."
];

let i = 0;
setInterval(() => {
  i = (i + 1) % headlines.length;
  document.querySelector(".breaking p").textContent = headlines[i];
}, 4000);