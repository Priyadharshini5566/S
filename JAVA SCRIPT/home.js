// Grab DOM elements for Drawer Drawer Action Control
const menuOpenBtn = document.getElementById('menu-open');
const menuCloseBtn = document.getElementById('menu-close');
const mobileDrawer = document.getElementById('mobile-drawer');

// Open side menu function 
menuOpenBtn.addEventListener('click', () => {
    mobileDrawer.style.right = '0%';
});

// Close side menu function
menuCloseBtn.addEventListener('click', () => {
    mobileDrawer.style.right = '-100%';
});

// Smooth closing window interaction fallback click rule
document.addEventListener('click', (event) => {
    if (!mobileDrawer.contains(event.target) && event.target !== menuOpenBtn) {
        mobileDrawer.style.right = '-100%';
    }
});