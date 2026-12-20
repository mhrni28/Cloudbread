// Ganti data berikut dengan identitas anggota kelompok yang sebenarnya.
// Untuk menambah anggota, salin satu objek dan ubah datanya.
const members = [
  { name: "Nama Anggota 1", nim: "NIM Anggota 1", className: "Kelas IF-XX-XX", initials: "A1" },
  { name: "Nama Anggota 2", nim: "NIM Anggota 2", className: "Kelas IF-XX-XX", initials: "A2" },
  { name: "Nama Anggota 3", nim: "NIM Anggota 3", className: "Kelas IF-XX-XX", initials: "A3" }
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
