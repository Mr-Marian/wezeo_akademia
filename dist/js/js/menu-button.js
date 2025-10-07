const menuButton = document.querySelector('.menu-button');  
const navMenu = document.querySelector('.nav-menu');        
const navLinks = document.querySelectorAll('.nav-menu a');  

function toggleMenu() {                             
    navMenu.classList.toggle('menu-is-open');       
    menuButton.classList.toggle('active');          
}

function closeMenu() {                              
    menuButton.classList.remove('active');          
    navMenu.classList.remove('menu-is-open');       
    navMenu.classList.remove('menu-is-active');     
}

menuButton.addEventListener('click', toggleMenu);

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        closeMenu();
        console.log('Clicking on the link', link.textContent);
    });
});

document.addEventListener('click', (e) => {
    const isClickInsideNav = navMenu.contains(e.target);
    const isClickOnBurger = menuButton.contains(e.target);

    if (!isClickInsideNav && !isClickOnBurger && navMenu.classList.contains('menu-is-active')) {
        closeMenu();
    }
});

console.log('Burger menu is ready!');
console.log('Reduce window to mobile size to view burger menu')