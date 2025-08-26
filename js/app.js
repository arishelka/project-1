const navToggle = document.querySelector('.navToggle') // get btn 
const nav = document.querySelector('.header__nav') // get navigation

navToggle.addEventListener('click', () => {
    nav.classList.toggle('active')

}) // при кліці на кнопку ми додаємо клас active блоку header__nav, і забираємо його при повторному