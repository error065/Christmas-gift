// Layar hadiah: pasang foto, animasi buka/tutup, dan ucapan
const $ = (id) => document.getElementById(id);
const panggung = $("panggung");

// Satu foto besar di tengah kotak
function pasangFoto() {
  const gambar = new Image();
  gambar.src = CONFIG.foto;
  gambar.alt = "Foto kado";
  // Jika file tidak ditemukan, tampilkan kotak pengganti
  gambar.onerror = () => {
    const pengganti = document.createElement("span");
    pengganti.textContent = gambar.alt;
    gambar.replaceWith(pengganti);
  };

  const kartu = document.createElement("div");
  kartu.className = "foto";
  kartu.append(gambar);
  $("album").append(kartu);
}

function bukaKado() {
  $("ucapan").hidden = true;
  $("isi").hidden = false;
  $("tutup").hidden = false;
  setTimeout(() => panggung.classList.add("terbuka"), 300);
}

function tutupKado() {
  $("tutup").hidden = true;
  document.querySelector(".foto").style.transitionDelay = "0s";
  panggung.classList.remove("terbuka");

  // Setelah tutup terpasang, sembunyikan kado
  setTimeout(() => {
    $("isi").hidden = true;
    $("ucapan").hidden = false;
  }, 1100);
}

function buatSalju(jumlah) {
  for (let i = 0; i < jumlah; i++) {
    const butir = document.createElement("i");
    butir.style.left = `${Math.random() * 100}%`;
    butir.style.animationDuration = `${5 + Math.random() * 7}s`;
    butir.style.animationDelay = `${-Math.random() * 10}s`;
    $("salju").append(butir);
  }
}

$("judul").textContent = CONFIG.ucapan;
$("pesan").textContent = CONFIG.pesan;
$("pengirim").textContent = `Dari ${CONFIG.pengirim}`;
$("tutup").onclick = tutupKado;
$("ulang").onclick = bukaKado;

pasangFoto();
buatSalju(40);
