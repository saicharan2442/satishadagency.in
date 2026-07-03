/* ==========================================
   SATISH AGENCY - SCRIPT
   ========================================== */

const topLayer     = document.getElementById('topLayer');
const hero         = document.querySelector('.hero');
const navbar       = document.getElementById('navbar');
const hamburger    = document.getElementById('hamburger');
const navMenu      = document.getElementById('navMenu');
const navLinks     = document.querySelectorAll('.nav-link');
const backToTop    = document.getElementById('backToTop');
const filterTabs   = document.querySelectorAll('.filter-tab');
const productCards = document.querySelectorAll('.product-card');
const statNumbers  = document.querySelectorAll('.stat-num');


// ============ HERO REVEAL ============
if (hero && topLayer) {
    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        topLayer.style.setProperty('--x', (e.clientX - rect.left) + 'px');
        topLayer.style.setProperty('--y', (e.clientY - rect.top) + 'px');
    });

    hero.addEventListener('mouseleave', () => {
        topLayer.style.setProperty('--x', '-500px');
        topLayer.style.setProperty('--y', '-500px');
    });

    hero.addEventListener('touchmove', (e) => {
        const touch = e.touches[0];
        const rect  = hero.getBoundingClientRect();
        topLayer.style.setProperty('--x', (touch.clientX - rect.left) + 'px');
        topLayer.style.setProperty('--y', (touch.clientY - rect.top) + 'px');
    }, { passive: true });

    hero.addEventListener('touchend', () => {
        topLayer.style.setProperty('--x', '-500px');
        topLayer.style.setProperty('--y', '-500px');
    });
}


// ============ NAVBAR SCROLL ============
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    if (scrollY > 500) backToTop.classList.add('visible');
    else backToTop.classList.remove('visible');

    updateActiveNav();
    animateStats();
});


// ============ MOBILE MENU ============
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});


// ============ ACTIVE NAV LINK ============
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 200;

    sections.forEach(section => {
        const top    = section.offsetTop;
        const height = section.offsetHeight;
        const id     = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + id) {
                    link.classList.add('active');
                }
            });
        }
    });
}


// ============ SMOOTH SCROLL ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const targetPos = target.offsetTop - 80;
            window.scrollTo({ top: targetPos, behavior: 'smooth' });
        }
    });
});


// ============ BACK TO TOP ============
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ============ PRODUCT FILTER ============
filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const filter = tab.getAttribute('data-filter');

        productCards.forEach((card, index) => {
            const category = card.getAttribute('data-category');

            if (filter === 'all' || category === filter || category === 'all') {
                card.classList.remove('hidden-card');
                card.classList.add('show-card');
                card.style.animationDelay = (index * 0.03) + 's';
            } else {
                card.classList.add('hidden-card');
                card.classList.remove('show-card');
            }
        });
    });
});


// ============ STATS COUNTER ============
let statsAnimated = false;

function animateStats() {
    const statsSection = document.querySelector('.stats-section');
    if (!statsSection || statsAnimated) return;

    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100 && rect.bottom > 0) {
        statsAnimated = true;
        statNumbers.forEach(num => {
            const target   = parseInt(num.getAttribute('data-count'));
            const duration = 1800;
            const step     = target / (duration / 16);
            let current    = 0;

            const counter = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(counter);
                }
                num.textContent = Math.floor(current);
            }, 16);
        });
    }
}


// ============ WHATSAPP FORM SUBMIT ============
function sendToWhatsApp(e) {
    e.preventDefault();

    const submitBtn = document.getElementById('submitBtn');
    submitBtn.classList.add('loading');

    const name     = document.getElementById('name').value.trim();
    const phone    = document.getElementById('phone').value.trim();
    const school   = document.getElementById('school').value.trim() || 'Not specified';
    const product  = document.getElementById('product').value;
    const quantity = document.getElementById('quantity').value.trim() || 'Not specified';
    const message  = document.getElementById('message').value.trim() || 'No message';

    const waMessage = [
        '━━━━━━━━━━━━━━━━━━━━',
        '📋 *NEW ENQUIRY*',
        '*Satish Agency*',
        '━━━━━━━━━━━━━━━━━━━━',
        '',
        '👤 *Name:* ' + name,
        '📞 *Phone:* ' + phone,
        '🏫 *School:* ' + school,
        '📦 *Product:* ' + product,
        '🔢 *Quantity:* ' + quantity,
        '',
        '💬 *Message:*',
        message,
        '',
        '━━━━━━━━━━━━━━━━━━━━',
        '📩 _via Satish Agency Website_'
    ].join('%0A');

    const whatsappNumber = '919493857237';
    const whatsappURL    = `https://wa.me/${whatsappNumber}?text=${waMessage}`;

    setTimeout(() => {
        window.open(whatsappURL, '_blank');
        submitBtn.classList.remove('loading');
        document.getElementById('contactForm').reset();
        showToast('✅ Redirecting to WhatsApp...');
    }, 500);
}


// ============ TOAST ============
function showToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 24px;
        left: 50%;
        transform: translateX(-50%) translateY(-100px);
        background: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(37, 211, 102, 0.4);
        color: white;
        padding: 14px 28px;
        border-radius: 25px;
        font-size: 13px;
        font-weight: 600;
        z-index: 99999;
        box-shadow: 0 12px 30px rgba(37, 211, 102, 0.3);
        transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    `;
    document.body.appendChild(toast);

    setTimeout(() => toast.style.transform = 'translateX(-50%) translateY(0)', 100);
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(-100px)';
        setTimeout(() => toast.remove(), 400);
    }, 2500);
}


// ============ SCROLL REVEAL ============
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.about-card, .product-card, .gallery-item, .info-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});


console.log(
    '%c ✨ SATISH AGENCY %c Premium School Solutions ',
    'background: linear-gradient(135deg, #8b5cf6, #ec4899); color: white; font-size: 16px; font-weight: bold; padding: 8px 14px; border-radius: 6px 0 0 6px;',
    'background: #0a0a1f; color: #f59e0b; font-size: 13px; padding: 11px 14px; border-radius: 0 6px 6px 0;'
);