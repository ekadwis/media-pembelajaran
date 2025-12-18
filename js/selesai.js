// File selesai.js: Script untuk menampilkan skor akhir

// Ambil parameter skor dari URL
const urlParams = new URLSearchParams(window.location.search);
const score = urlParams.get("score");

// Elemen untuk menampilkan skor
const scoreElement = document.getElementById("score");
const messageElement = document.getElementById("message");

// Update skor di HTML
if (score !== null) {
  scoreElement.textContent = `Skor Akhir Anda: ${score} poin`;

  // Tambahkan pesan berdasarkan skor (opsional, bisa diatur sesuka Anda)
  if (score >= 80) {
    messageElement.textContent = "Hebat sekali! Kamu sangat memahami materi ini!";
  } else if (score >= 50) {
    messageElement.textContent = "Kerja bagus! Tapi, masih ada yang perlu dipelajari lebih lanjut.";
  } else {
    messageElement.textContent = "Jangan menyerah! Ayo belajar lagi dan coba lagi.";
  }
} else {
  scoreElement.textContent = "Skor tidak ditemukan.";
  messageElement.textContent = "Sepertinya ada kesalahan. Coba ulangi bermain kuis.";
}