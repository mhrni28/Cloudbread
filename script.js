// Ganti data berikut dengan identitas anggota kelompok yang sebenarnya.
// Untuk menambah anggota, salin satu objek dan ubah datanya.
const members = [
  { name: "Galuh Maharani", nim: "103112400230", className: "Kelas IF-12-06", initials: "GM" },
  { name: "Dina Nadhyfa", nim: "103112430052", className: "Kelas IF-12-06", initials: "DN" },
  { name: "Aisyah Ahmad", nim: "103112430106", className: "Kelas IF-12-06", initials: "AA" },
  { name: "Ayu Setyaning Tyas", nim: "103112430119", className: "Kelas IF-12-06", initials: "AT" }
];

const list = document.getElementById("member-list");
list.innerHTML = members.map(member => `
  <article class="card">
    <div class="avatar">${member.initials}</div>
    <h3>${member.name}</h3>
    <div class="role">ANGGOTA KELOMPOK</div>
    <div class="meta"><strong>NIM:</strong> ${member.nim}<br><strong>Kelas:</strong> ${member.className}</div>
  </article>
`).join("");
