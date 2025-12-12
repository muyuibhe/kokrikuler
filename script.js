document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Background Sound Toggle
    // ----------------------------------------------------
    const ambienceAudio = document.getElementById('ambience-audio');
    const ambienceToggle = document.getElementById('ambience-toggle');
    let isPlaying = false; // Status awal: OFF

    // Matikan secara default dan atur volume
    ambienceAudio.volume = 0.2; // Volume lembut
    ambienceAudio.pause();

    ambienceToggle.addEventListener('click', () => {
        if (!isPlaying) {
            ambienceAudio.play().catch(error => {
                console.error("Gagal memutar audio: Browser memerlukan interaksi user pertama.", error);
                alert("Klik sekali lagi untuk mengaktifkan musik latar.");
            });
            ambienceToggle.innerHTML = '<span class="icon-text">🎶 OFF</span>';
            isPlaying = true;
        } else {
            ambienceAudio.pause();
            ambienceToggle.innerHTML = '<span class="icon-text">🎶 ON</span>';
            isPlaying = false;
        }
    });

    // ----------------------------------------------------
    // 2. Play Sound Alat Musik
    // ----------------------------------------------------
    const playButtons = document.querySelectorAll('.play-button');
    let currentPlayingAudio = null;

    playButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.dataset.audioTarget;
            const targetAudio = document.getElementById(targetId);

            // Jika ada audio yang sedang diputar, hentikan dulu
            if (currentPlayingAudio && currentPlayingAudio !== targetAudio) {
                currentPlayingAudio.pause();
                currentPlayingAudio.currentTime = 0;
            }

            // Putar atau hentikan audio yang diklik
            if (targetAudio.paused) {
                targetAudio.play();
                button.innerHTML = '<span class="icon-text">◼ Hentikan</span>';
                currentPlayingAudio = targetAudio;
            } else {
                targetAudio.pause();
                targetAudio.currentTime = 0; // Kembalikan ke awal
                button.innerHTML = '<span class="icon-text">▶ Putar Suara</span>';
                currentPlayingAudio = null;
            }

            // Reset tombol lain saat audio selesai
            targetAudio.onended = () => {
                button.innerHTML = '<span class="icon-text">▶ Putar Suara</span>';
                currentPlayingAudio = null;
            };
        });
    });

    // ----------------------------------------------------
    // 3. Galeri Lightbox
    // ----------------------------------------------------
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxOverlay = document.getElementById('lightbox-overlay');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxClose = document.querySelector('.lightbox-close');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const largeSrc = item.dataset.largeSrc;
            lightboxImage.src = largeSrc;
            lightboxOverlay.classList.add('show'); // Tambahkan class untuk fade-in CSS
        });
    });

    // Tutup lightbox
    lightboxClose.addEventListener('click', () => {
        lightboxOverlay.classList.remove('show');
    });

    lightboxOverlay.addEventListener('click', (e) => {
        // Tutup jika klik di area overlay, bukan pada konten
        if (e.target === lightboxOverlay) {
            lightboxOverlay.classList.remove('show');
        }
    });

    // ----------------------------------------------------
    // 4. Animasi Scroll (Intersection Observer)
    // ----------------------------------------------------
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% dari elemen harus terlihat
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // observer.unobserve(entry.target); // Opsional: Hentikan observasi setelah sekali terlihat
            } else {
                 // Opsional: Hapus class saat tidak terlihat (efek kembali)
                 entry.target.classList.remove('is-visible');
            }
        });
    }, observerOptions);

    // Amati semua elemen yang perlu di-fade-in
    const fadeElements = document.querySelectorAll('.section-fade-in');
    fadeElements.forEach(el => observer.observe(el));
});