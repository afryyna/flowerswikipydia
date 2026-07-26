document.addEventListener('DOMContentLoaded', () => {
  const sliderWrapper = document.getElementById('sliderWrapper');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const totalSlides = document.querySelectorAll('.slide-card').length;

  let currentIndex = 0;

  // Fungsi untuk mengemaskini posisi slide
  function updateSlider() {
    sliderWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  // Klik Butang Kanan (Next)
  nextBtn.addEventListener('click', () => {
    if (currentIndex < totalSlides - 1) {
      currentIndex++;
    } else {
      currentIndex = 0; // Pusing balik ke slide pertama (looping)
    }
    updateSlider();
  });

  // Klik Butang Kiri (Previous)
  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
    } else {
      currentIndex = totalSlides - 1; // Pusing ke slide terakhir
    }
    updateSlider();
  });
});