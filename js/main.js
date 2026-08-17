const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('toggle');
    });

    // Menutup menu otomatis ketika salah satu link diklik di perangkat mobile
    document.querySelectorAll('.nav-menu li a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('toggle');
        });
    });
}
// Efek Resleting Teks saat di-scroll
window.addEventListener('scroll', () => {
    let scrollY = window.scrollY;
    const textTop = document.querySelector('.text-top');
    const textBottom = document.querySelector('.text-bottom');

    if (textTop && textBottom) {
        // Semakin ke bawah scroll-nya, teks atas bergeser ke kiri/atas, teks bawah ke kanan/bawah
        let offset = scrollY * 0.5; // Kecepatan terpisah
        textTop.style.transform = `translateX(-${offset}px)`;
        textBottom.style.transform = `translateX(${offset}px)`;
    }
});
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('dotsContainer');
let slideTimer;

// Inisialisasi titik navigasi (Dots) sesuai jumlah slide
if (dotsContainer && slides.length > 0) {
    dotsContainer.innerHTML = ''; // Reset container
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => switchSlide(index));
        dotsContainer.appendChild(dot);
    });
}

function switchSlide(index) {
    // Hentikan video pada slide sebelumnya jika ada
    const prevMedia = slides[currentSlide].querySelector('video');
    if (prevMedia) {
        prevMedia.pause();
        prevMedia.currentTime = 0;
    }

    // Nonaktifkan slide & dot lama
    slides[currentSlide].classList.remove('active');
    document.querySelectorAll('.dot')[currentSlide].classList.remove('active');
    
    // Aktifkan slide & dot baru
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    document.querySelectorAll('.dot')[currentSlide].classList.add('active');
    
    // Play video jika slide baru adalah video
    const currentMedia = slides[currentSlide].querySelector('video');
    if (currentMedia) {
        currentMedia.play();
    }
    
    // Mulai timer untuk foto
    startTimer();
}

// Panggil fungsi ini jika durasi video habis
function handleMediaEnd() {
    let next = (currentSlide + 1) % slides.length;
    switchSlide(next);
}

// Timer otomatis untuk foto (10 detik)
function startTimer() {
    clearTimeout(slideTimer);
    const activeSlide = slides[currentSlide];
    
    if (activeSlide && activeSlide.dataset.type === 'image') {
        slideTimer = setTimeout(() => {
            let next = (currentSlide + 1) % slides.length;
            switchSlide(next);
        }, 10000); // 10000 ms = 10 detik
    }
}

// Jalankan slider saat halaman selesai dimuat
document.addEventListener('DOMContentLoaded', () => {
    startTimer();
});
// Fungsi Membuka Modal Detail Menu
function openMenuModal(imgSrc, title, desc, flavor) {
    const modal = document.getElementById('menuModal');
    document.getElementById('modalImg').src = imgSrc;
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalDesc').innerText = desc;
    document.getElementById('modalFlavor').innerText = flavor;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Mencegah halaman utama bisa di-scroll saat modal terbuka
}

// Fungsi Menutup Modal & Kembali ke Halaman Utama
function closeMenuModal() {
    const modal = document.getElementById('menuModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Mengembalikan fungsi scroll halaman utama
}

// Fungsi Membuka Modal Event
function openEventModal() {
    const modal = document.getElementById('eventModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Fungsi Menutup Modal Event
function closeEventModal() {
    const modal = document.getElementById('eventModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}