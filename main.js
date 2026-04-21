// Drawer menü elemek
const drawer = document.getElementById('drawer');
const overlay = document.getElementById('overlay');
const openBtn = document.getElementById('openDrawer');
const closeBtn = document.getElementById('closeDrawer');

// Nyitás
function openDrawer() {
    drawer.classList.add('open');
    overlay.classList.add('active');
}

// Zárás
function closeDrawer() {
    drawer.classList.remove('open');
    overlay.classList.remove('active');
}

// Gombok
if (openBtn) openBtn.addEventListener('click', openDrawer);
if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
if (overlay) overlay.addEventListener('click', closeDrawer);

// Menüpontokra kattintás után bezárás
document.querySelectorAll('.drawer-link').forEach(link => {
    link.addEventListener('click', function(e) {
        closeDrawer();
        const targetId = this.getAttribute('data-link');
        if (targetId && targetId !== 'home') {
            e.preventDefault();
            const target = document.getElementById(targetId);
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Kontakt űrlap
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Ďakujeme za správu! Čoskoro vás budeme kontaktovať.');
        this.reset();
    });
}
// ========== VISSZA A TETEJÉRE GOMB ==========
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
// ========== COOKIE BANNER ==========
const cookieBanner = document.getElementById('cookieBanner');
const acceptBtn = document.getElementById('acceptCookies');

if (cookieBanner && acceptBtn) {
    // Ellenőrizzük, hogy a felhasználó már elfogadta-e
    if (!localStorage.getItem('cookiesAccepted')) {
        // Banner megjelenítése 0.5 másodperc múlva
        setTimeout(() => {
            cookieBanner.classList.add('show');
        }, 500);
    }
    
    // Elfogadás gomb
    acceptBtn.addEventListener('click', () => {
        localStorage.setItem('cookiesAccepted', 'true');
        cookieBanner.classList.remove('show');
    });
}
// ========== SCROLL ANIMÁCIÓ (elemek megjelenése görgetéskor) ==========
const scrollElements = document.querySelectorAll('.service-card, .partner-card, .about-card, .timeline-vertical-item');

const elementInView = (el) => {
    const rect = el.getBoundingClientRect();
    return rect.top <= window.innerHeight - 100;
};

const displayScrollElement = (el) => {
    el.classList.add('visible');
};

const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el)) {
            displayScrollElement(el);
        }
    });
};

window.addEventListener('scroll', handleScrollAnimation);
window.addEventListener('load', handleScrollAnimation);