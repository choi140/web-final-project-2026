const themeBtn = document.querySelector('#theme-btn');
const body = document.querySelector('body');

themeBtn.addEventListener('click', function () {
  body.classList.toggle('dark');
  if (body.classList.contains('dark')) {
    themeBtn.textContent = '라이트';
  } else {
    themeBtn.textContent = '다크';
  }
});

const menuBtn = document.querySelector('#menu-btn');
const gnb = document.querySelector('#gnb');

menuBtn.addEventListener('click', function () {
  gnb.classList.toggle('open');
  menuBtn.classList.toggle('open');
});

document.querySelectorAll('.gnb-list a').forEach(function (link) {
  link.addEventListener('click', function () {
    gnb.classList.remove('open');
    menuBtn.classList.remove('open');
  });
});
