// Testimonials Slider
const sliders = document.querySelectorAll('[data-slider]');

sliders.forEach(slider => {
  const track = slider.querySelector('.slider__track');
  const slides = slider.querySelectorAll('.slider__slide');
  const prevBtn = slider.querySelector('[data-prev]');
  const nextBtn = slider.querySelector('[data-next]');
  const dotsContainer = slider.querySelector('[data-dots]');

  let currentIndex = 0;
  const totalSlides = slides.length;

  // إنشاء dots
  const dots = [];
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('button');
    dot.classList.add('slider__dot');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => {
      goToSlide(i);
    });
    dotsContainer.appendChild(dot);
    dots.push(dot);
  }

  // تحديث وضع dot النشط
  function updateDots() {
    dots.forEach(dot => dot.classList.remove('active'));
    dots[currentIndex].classList.add('active');
  }

  // الانتقال لشريحة معينة
  function goToSlide(index) {
    currentIndex = index;
    const offset = -currentIndex * 100;
    track.style.transform = `translateX(${offset}%)`;
    updateDots();
  }

  // أزرار السابق و التالي
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
      goToSlide(currentIndex);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % totalSlides;
      goToSlide(currentIndex);
    });
  }

  // بدء السلايدر بالشريحة الأولى
  goToSlide(0);
});