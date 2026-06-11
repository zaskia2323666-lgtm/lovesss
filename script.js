// Variable pembantu untuk simulasi waktu progress bar
let progressInterval;

// --- 2. UPDATE: LOGIKA TOMBOL MUSIK TOGGLE PLAY/PAUSE (ALAMAT SPOTIFY) ---
function togglePlayPause() {
    const music = document.getElementById("bg-music");
    const spotifyPlayBtn = document.getElementById("spotify-play-btn");
    const floatingMusicBtn = document.querySelector(".floating-music");
    const progressBar = document.getElementById("progress-running");
    const currentTimeText = document.getElementById("current-time");

    if (music.paused) {
        music.play();
        // Ganti ikon tombol ke Pause
        spotifyPlayBtn.innerText = "⏸️";
        if (floatingMusicBtn) floatingMusicBtn.innerText = "⏸️";

        // Jalankan simulasi progress bar ala Spotify
        let currentPercent = parseFloat(progressBar.style.width) || 0;
        let seconds = 0;

        progressInterval = setInterval(() => {
            if (currentPercent < 100) {
                currentPercent += 0.5; // Naikin progress bar-nya
                progressBar.style.width = currentPercent + "%";
                
                // Update teks menit tiruan berjalan
                seconds++;
                let displayMin = Math.floor(seconds / 60);
                let displaySec = seconds % 60;
                currentTimeText.innerText = `${displayMin}:${displaySec < 10 ? '0' : ''}${displaySec}`;
            } else {
                clearInterval(progressInterval);
            }
        }, 1000);

    } else {
        music.pause();
        // Balikkan ikon tombol ke Play
        spotifyPlayBtn.innerText = "▶️";
        if (floatingMusicBtn) floatingMusicBtn.innerText = "🎵";
        
        // Hentikan jalannya progress bar saat di-pause
        clearInterval(progressInterval);
    }
}