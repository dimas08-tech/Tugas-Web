// ============================================
// 1. Dark Mode Toggle
// ============================================
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeToggleBtn.querySelector('i');

// Cek preferensi user sebelumnya dari LocalStorage
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') {
    body.setAttribute('data-theme', 'dark');
    icon.classList.replace('fa-moon', 'fa-sun');
}

// Fungsi ketika tombol ditekan
themeToggleBtn.addEventListener('click', () => {
    if (body.hasAttribute('data-theme')) {
        body.removeAttribute('data-theme');
        icon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'light');
    } else {
        body.setAttribute('data-theme', 'dark');
        icon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'dark');
    }
});

// ============================================
// 2. Efek Typing Text pada Hero Section
// ============================================
const textArray = ["Mahasiswa Teknik Informatika", "Database Enthusiast", "Web Developer"];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000; // Waktu jeda sebelum kata berikutnya
let textArrayIndex = 0;
let charIndex = 0;

const typingSpan = document.getElementById("typing-text");

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        typingSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        typingSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 500);
    }
}

// Memulai fungsi saat halaman dimuat
document.addEventListener("DOMContentLoaded", function() {
    if(textArray.length) setTimeout(type, newTextDelay + 250);
});

// ============================================
// 3. Animasi Fade-in Saat Scroll
// ============================================
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
    threshold: 0.2, // Elemen muncul ketika 20% terlihat di layar
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Berhenti mengamati setelah muncul
        }
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

// ============================================
// 4. Tombol Back to Top
// ============================================
const backToTopBtn = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    // Munculkan tombol jika di-scroll sejauh 300px
    if (window.pageYOffset > 300) {
        backToTopBtn.style.display = "block";
    } else {
        backToTopBtn.style.display = "none";
    }
});

backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});