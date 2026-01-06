// Jam & tanggal realtime (Indonesia)
let _clockTimer = null;

function waktu() {
  const now = new Date();

  const namaHari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const namaBulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];

  const hari = namaHari[now.getDay()];
  const tanggal = now.getDate();
  const bulan = namaBulan[now.getMonth()];
  const tahun = now.getFullYear();

  const jam = String(now.getHours()).padStart(2, "0");
  const menit = String(now.getMinutes()).padStart(2, "0");
  const detik = String(now.getSeconds()).padStart(2, "0");

  const elHari = document.getElementById("clock-day");
  const elTanggal = document.getElementById("clock-date");
  const elJam = document.getElementById("clock-time");

  if (elHari) elHari.textContent = hari;
  if (elTanggal) elTanggal.textContent = `${tanggal} ${bulan} ${tahun}`;
  if (elJam) elJam.textContent = `${jam}:${menit}:${detik}`;

  // Pastikan tidak membuat banyak timer kalau waktu() terpanggil lagi
  if (_clockTimer) return;

  _clockTimer = setInterval(() => {
    const now2 = new Date();

    const hari2 = namaHari[now2.getDay()];
    const tanggal2 = now2.getDate();
    const bulan2 = namaBulan[now2.getMonth()];
    const tahun2 = now2.getFullYear();

    const jam2 = String(now2.getHours()).padStart(2, "0");
    const menit2 = String(now2.getMinutes()).padStart(2, "0");
    const detik2 = String(now2.getSeconds()).padStart(2, "0");

    if (elHari) elHari.textContent = hari2;
    if (elTanggal) elTanggal.textContent = `${tanggal2} ${bulan2} ${tahun2}`;
    if (elJam) elJam.textContent = `${jam2}:${menit2}:${detik2}`;
  }, 1000);
}
