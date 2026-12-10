document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('open-btn');
    const introScreen = document.getElementById('intro-screen');
    const mainContent = document.getElementById('main-content');
    const video = document.getElementById('pmv-video');
    const replayConfettiBtn = document.getElementById('replay-confetti');

    // Fungsi menembakkan konfeti
    function launchConfetti() {
        const duration = 3 * 1000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 4,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#f59e0b', '#ec4899', '#38bdf8', '#ffffff']
            });
            confetti({
                particleCount: 4,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#f59e0b', '#ec4899', '#38bdf8', '#ffffff']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }

    // Event saat tombol "Buka Kejutan" diklik
    openBtn.addEventListener('click', () => {
        // Hilangkan layar pembuka
        introScreen.classList.add('fade-out');
        
        // Tampilkan konten utama
        mainContent.classList.remove('hidden');
        
        setTimeout(() => {
            mainContent.classList.add('visible');
            launchConfetti();
            
            // Otomatis putar video (berhasil karena dipicu interaksi klik user)
            video.play().catch(err => {
                console.log('Autoplay dicegah browser, user bisa klik play manual:', err);
            });
        }, 300);

        setTimeout(() => {
            introScreen.style.display = 'none';
        }, 800);
    });

    // Tombol rayakan lagi
    replayConfettiBtn.addEventListener('click', () => {
        launchConfetti();
    });

    // Konfeti kecil saat video selesai diputar
    video.addEventListener('ended', () => {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
    });
});
