const header = document.querySelector('.header');

window.addEventListener('scroll', function () {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

AOS.init({ duration: 800, once: true });

new Swiper('.tea-swiper', {
  loop: true,
  centeredSlides: true,
  slideToClickedSlide: true,
  spaceBetween: 24,
  slidesPerView: 'auto',
  pagination: { el: '.swiper-pagination', clickable: true },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});

// 카드 모달
const teaModal = document.querySelector('#tea-modal');
const modalImg = document.querySelector('#tea-modal-img');
const modalType = document.querySelector('#tea-modal-type');
const modalTitle = document.querySelector('#tea-modal-title');
const modalDesc = document.querySelector('#tea-modal-desc');
const modalTemp = document.querySelector('#tea-modal-temp');
const modalTime = document.querySelector('#tea-modal-time');

document.querySelectorAll('.card').forEach(function (card) {
  card.querySelector('.tea-btn').addEventListener('click', function () {
    const img = card.querySelector('img');
    modalImg.src = img.src;
    modalImg.alt = img.alt;
    modalType.textContent = card.querySelector('.card-type').textContent;
    modalTitle.textContent = card.querySelector('h3').textContent;
    modalDesc.textContent = card.querySelector('.detail-desc').textContent;
    modalTemp.textContent = card.querySelector('.detail-temp').textContent;
    modalTime.textContent = card.querySelector('.detail-time').textContent;
    teaModal.classList.add('open');
  });
});

document.querySelector('#tea-modal-close').addEventListener('click', function () {
  teaModal.classList.remove('open');
});
