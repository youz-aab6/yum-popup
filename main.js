const menuItems = document.querySelectorAll('.menu-item');

menuItems.forEach((item) => {
    item.addEventListener('click', (e) => {
    e.preventDefault();

    menuItems.forEach((a) => {
        a.classList.remove('open');
        a.classList.add('close');
    });

    item.classList.add('open');
    item.classList.remove('close');

});
});


const findUsBtn = document.querySelector('.findus-btn');
const modalWrapper = document.querySelector('.map');
const closeBtn = document.querySelector('.modal-close');
const dimArea = document.querySelector('.dim');


findUsBtn.addEventListener('click', () => {
    modalWrapper.classList.add('active');
});


closeBtn.addEventListener('click', () => {
    modalWrapper.classList.remove('active');
});


dimArea.addEventListener('click', () => {
    modalWrapper.classList.remove('active');
});



document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (a && a.getAttribute('href') === '#') {
      e.preventDefault();
    }
  });