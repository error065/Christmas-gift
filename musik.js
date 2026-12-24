// Musik berputar terus dari layar awal sampai akhir
const musik = new Audio(CONFIG.musik);
musik.loop = true;

function putarMusik() {
  if (musik.paused) musik.play().catch(() => {});
}

putarMusik(); // langsung, jika diizinkan browser
document.addEventListener("click", putarMusik); // jika tidak, saat ketukan pertama
