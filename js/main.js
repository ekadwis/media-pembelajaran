// File main.js: Script Global untuk mengatur navigasi umum

// Fungsi untuk memindahkan halaman (Redirect)
function navigateTo(url) {
  window.location.href = url;
}

// Tambahkan efek animasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
  const body = document.querySelector('body');
  body.style.opacity = 0;

  // Smooth Fade In Animasi
  body.style.transition = 'opacity 1s ease-in-out';
  body.style.opacity = 1;
});

// Fungsi untuk mengontrol musik di semua halaman
const bgMusic = document.getElementById('bg-music');
document.addEventListener('DOMContentLoaded', () => {
  // Perbaiki autoplay jika dicegah browser
  bgMusic.play().catch(() => {
    console.log('Autoplay dicegah. Klik tombol untuk memulai musik.');
  });
});

function toggleMusic() {
  if (bgMusic.paused) {
    bgMusic.play();
  } else {
    bgMusic.pause();
  }
}
