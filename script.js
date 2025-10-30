// =======================================================
// SCRIPT.JS - KODE FINAL DAN TERSTRUKTUR
// =======================================================

// --- 1. ANIMASI KLIK (RIPPLE EFFECT) ---
document.addEventListener('click', function(e) {
    const ripple = document.createElement('div');
    ripple.className = 'click-animation';
    ripple.style.left = e.pageX + 'px';
    ripple.style.top = e.pageY + 'px';
    document.body.appendChild(ripple);
    setTimeout(() => {
        ripple.remove();
    }, 500);
});

// --- 2. SMOOTH SCROLLING UNTUK NAVIGASI ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        // Hapus dan tambahkan kelas 'active' pada navbar
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        this.classList.add('active');
        
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// --- 3. NAVIGASI DINAMIS (Transparansi Navbar) ---
const nav = document.getElementById('navbar');
window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        nav.classList.add('navbar-scrolled');
    } else {
        nav.classList.remove('navbar-scrolled');
    }
});

// --- 4. TOMBOL SCROLL TO TOP ---
// Pastikan tombol HTML sudah disisipkan di awan_web3.html atau di sini.
// Saya sisipkan di sini agar lebih ringkas:
document.body.insertAdjacentHTML('beforeend', '<button id="scrollTopBtn" title="Kembali ke Atas"><i class="fas fa-arrow-up"></i></button>');

const scrollButton = document.getElementById("scrollTopBtn");

// Tampilkan/Sembunyikan tombol saat scrolling
window.onscroll = function() {
    if (document.body.scrollTop > 500 || document.documentElement.scrollTop > 500) {
        scrollButton.style.display = "block";
    } else {
        scrollButton.style.display = "none";
    }
};

// Fungsi saat tombol diklik
scrollButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


// =====================================================
// FUNGSI YANG BERGANTUNG PADA MUATAN HALAMAN (DOM LOADED)
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 5. ANIMASI SKILL BAR ---
    const skillSection = document.getElementById('skills');

    if (skillSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    document.querySelectorAll('.progress-bar').forEach(bar => {
                        const level = bar.getAttribute('data-level');
                        bar.style.width = level + '%';
                    });
                    observer.unobserve(skillSection); 
                }
            });
        }, { threshold: 0.5 });
        observer.observe(skillSection);
    }
    
    
    // --- 6. TYPING EFFECT ---
    const roles = ["Teknik Informasi", "Musik K-Pop", "Film Keren"];
    let roleIndex = 0;
    let charIndex = 0;
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const newRoleDelay = 2000;
    const typingElement = document.getElementById('typing-text');

    function type() {
        const currentRole = roles[roleIndex];
        if (charIndex < currentRole.length) {
            typingElement.textContent += currentRole.charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newRoleDelay);
        }
    }

    function erase() {
        const currentRole = roles[roleIndex];
        if (charIndex > 0) {
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(type, 500);
        }
    }
    
    // Mulai jika elemen pengetikan ditemukan
    if (typingElement) {
        type();
    }
    
});