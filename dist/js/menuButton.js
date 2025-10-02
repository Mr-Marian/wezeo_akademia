const menuButton = document.querySelector('#menuButton');
const mobileMenu = document.querySelector('#mobileMenu');
const menuOverlay = document.querySelector('#menuOverlay');
const closeButton = document.querySelector('#closeMenuButton');

function toggleMenu() {
    const isMenuClosed = mobileMenu.classList.contains('translate-x-full');
    
    if (isMenuClosed) {
        mobileMenu.classList.remove('translate-x-full');
        mobileMenu.classList.add('translate-x-0');
        
        menuOverlay.classList.remove('hidden');
        setTimeout(() => {
            menuOverlay.classList.remove('opacity-0');
            menuOverlay.classList.add('opacity-50');
        }, 10);
        
        document.body.style.overflow = 'hidden';
        menuButton.setAttribute('aria-expanded', 'true');
    } else {
        mobileMenu.classList.add('translate-x-full');
        mobileMenu.classList.remove('translate-x-0');
        
        menuOverlay.classList.remove('opacity-50');
        menuOverlay.classList.add('opacity-0')
        setTimeout(() => {
            menuOverlay.classList.add('hidden');
        }, 300);
        
        document.body.style.overflow = '';
        menuButton.setAttribute('aria-expended', 'false');
    }
}

if (menuButton) {
    menuButton.addEventListener('click', toggleMenu);
}

if (menuOverlay) {
    menuOverlay.addEventListener('click', toggleMenu);
}

if (closeButton) {
    closeButton.addEventListener('click', toggleMenu);
}

if (mobileMenu) {
    const menuLinks = mobileMenu.querySelectorAll('a');
    menuLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && !mobileMenu.classList.contains('translate-x-full')) {
        toggleMenu();
    }
});

const dropdownToggles = document.querySelectorAll('.mobile-dropdown-toggle');

dropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', function(e) {
        e.preventDefault();
        const dropdownMenu = this.nextElementSibling;
        const arrow = this.querySelector('svg');
        
        dropdownMenu.classList.toggle('hidden');
        arrow.classList.toggle('rotate-180');
    });
});