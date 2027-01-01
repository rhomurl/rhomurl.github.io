const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

const mobileNav = document.getElementById('mobileNav');
document.getElementById('mobileToggle').addEventListener('click', () => mobileNav.classList.add('active'));
document.getElementById('mobileClose').addEventListener('click', () => mobileNav.classList.remove('active'));
