
const hamb = document.querySelector('#header .hamb');
const navList = document.querySelector('#header .nav-list ul');

const navLinks = document.querySelectorAll('#header .nav-list ul li a');

hamb.addEventListener('click', () => {
    hamb.classList.toggle('active');
    navList.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamb.classList.remove('active');
        navList.classList.remove('active');
    });
});

