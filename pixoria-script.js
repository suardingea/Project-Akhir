// ===============================
// MOBILE MENU TOGGLE
// ===============================
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// ===============================
// SMOOTH SCROLL (TIDAK DIPAKAI LAGI UNTUK SHOW/HIDE)
// ===============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetID = this.getAttribute('href').replace('#', '');
        showSection(targetID);

        // Close mobile menu
        document.getElementById('navLinks').classList.remove('active');
    });
});

// ===============================
// SHOW / HIDE SECTION
// ===============================
function showSection(id) {
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        section.style.display = "none";
    });

    const target = document.getElementById(id);
    if (target) {
        target.style.display = "block";
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

// Default: tampilkan HOME saja
document.addEventListener("DOMContentLoaded", () => {
    showSection('home');

    // Trigger animasi card Studio Features saat halaman load
    initStudioAnimations();
});

// ===============================
// FADE-IN SCROLL ANIMATION (untuk semua fade-in)
const fadeElements = document.querySelectorAll('.fade-in');

const appearOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

fadeElements.forEach(element => {
    appearOnScroll.observe(element);
});

// ===============================
// STUDIO FEATURES ANIMASI
// ===============================
function initStudioAnimations() {
    const featureCards = document.querySelectorAll('#studio .feature-card');

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // tambahkan class .show di CSS
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    featureCards.forEach(card => observer.observe(card));
}

// ===============================
// BOOK NOW -> WHATSAPP
// ===============================
function bookNow(packageName) {
    const phoneNumber = '083893759714';
    const message = encodeURIComponent(
        `Halo PIXORIA STUDIO! Saya tertarik dengan paket "${packageName}". Mohon informasi lebih lanjut.`
    );
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappURL, '_blank');
}

// ===============================
// CLOSE MENU WHEN CLICK OUTSIDE
// ===============================
document.addEventListener('click', function(event) {
    const nav = document.querySelector('nav');
    const navLinks = document.getElementById('navLinks');
    
    if (!nav.contains(event.target) && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
    }
});

// ===============================
// ACTIVE NAVBAR DETECTION
// ===============================
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    
    sections.forEach(section => {
        if (section.style.display !== 'none') {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===============================
// DEBUG LOG
// ===============================
console.log('PIXORIA STUDIO Website Loaded Successfully! 📸');
console.log('Dibuat oleh: Marta Simarmata, Tripebriana Saragih, Junimawati Harefa, Ana Safitri Manullang');
