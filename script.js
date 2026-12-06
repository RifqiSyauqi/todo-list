const input = document.querySelector("#input-tugas");
const btnTambah = document.querySelector("#btn-tambah");
const pesanError = document.querySelector("#pesan-error");
const daftar = document.querySelector("#daftar");

// Data tugas: [{ teks: "...", selesai: false }]
let daftarTugas = [];

function simpan() {
  localStorage.setItem("tugas", JSON.stringify(daftarTugas));
}

function buatItem(tugas) {
  const item = document.createElement("li");
  const label = document.createElement("span");
  label.textContent = tugas.teks;
  item.appendChild(label);

  if (tugas.selesai) item.classList.add("selesai");

  // Update: tandai / batalkan selesai
  item.addEventListener("click", () => {
    item.classList.toggle("selesai");
    tugas.selesai = item.classList.contains("selesai");
    simpan();
  });

  // Delete: tombol Hapus
  const btnHapus = document.createElement("button");
  btnHapus.textContent = "Hapus";
  btnHapus.className = "btn-hapus";
  btnHapus.addEventListener("click", (e) => {
    e.stopPropagation(); // supaya tidak ikut memicu coret/batal coret
    item.remove();
    daftarTugas = daftarTugas.filter((t) => t !== tugas);
    simpan();
  });
  item.appendChild(btnHapus);

  daftar.appendChild(item);
}

// Create
btnTambah.addEventListener("click", () => {
  const teks = input.value.trim();
  if (teks === "") {
    pesanError.textContent = "Tugas tidak boleh kosong!";
    return;
  }
  pesanError.textContent = "";

  const tugas = { teks: teks, selesai: false };
  daftarTugas.push(tugas);
  buatItem(tugas);
  simpan();
  input.value = "";
});

// Tekan Enter = klik Tambah
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") btnTambah.click();
});

// Read: muat dari localStorage saat halaman dibuka (bonus)
try {
  daftarTugas = JSON.parse(localStorage.getItem("tugas")) || [];
} catch (e) {
  daftarTugas = [];
}
daftarTugas.forEach(buatItem);