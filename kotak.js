// Layar awal: buka tutup kotak, lalu tampilkan isi kado
const kado = document.querySelector("#kado");
document.querySelector("#penerima").textContent = CONFIG.penerima;

kado.addEventListener("click", () => {
  kado.classList.add("terbuka");
  setTimeout(() => {
    document.querySelector("#depan").hidden = true;
    bukaKado();
  }, 800);
});
