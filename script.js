const pages = [...document.querySelectorAll('.page')];
const prevButton = document.getElementById('prevPage');
const nextButton = document.getElementById('nextPage');
const currentPage = document.getElementById('currentPage');
const totalPages = document.getElementById('totalPages');
const progressBar = document.getElementById('progressBar');
const book = document.getElementById('book');

let index = 0;

function showPage(nextIndex) {
  index = Math.max(0, Math.min(pages.length - 1, nextIndex));

  pages.forEach((page, pageIndex) => {
    page.classList.toggle('active', pageIndex === index);
  });

  currentPage.textContent = String(index + 1).padStart(2, '0');
  totalPages.textContent = String(pages.length).padStart(2, '0');
  progressBar.style.width = `${((index + 1) / pages.length) * 100}%`;
  prevButton.disabled = index === 0;
  nextButton.disabled = index === pages.length - 1;
}

prevButton.addEventListener('click', () => showPage(index - 1));
nextButton.addEventListener('click', () => showPage(index + 1));

document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showPage(index - 1);
  if (event.key === 'ArrowRight') showPage(index + 1);
});

let touchStart = null;
book.addEventListener('touchstart', (event) => {
  touchStart = event.changedTouches[0].clientX;
}, { passive: true });
book.addEventListener('touchend', (event) => {
  if (touchStart === null) return;
  const distance = event.changedTouches[0].clientX - touchStart;
  if (Math.abs(distance) > 45) showPage(index + (distance < 0 ? 1 : -1));
  touchStart = null;
}, { passive: true });

showPage(0);
