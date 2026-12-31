# Daftar Perubahan

## 1. Halaman kosong di SkinCheck/ArungMasa (variabel p), jarak fitur terlalu jauh, dan bagian belum terisi kini disembunyikan
File: `assets/app.js`

Sebelum:
```
    ${
    DETAIL.map(
        ([key, titleID, titleEN]) => `
        <h3 class="${key === "features" ? "project-detail-features-title" : ""}">
        ${T(titleID, titleEN)}
        </h3>

        <p class="${key === "features" ? "project-detail-features" : ""}">
            ${
            t(
                project.detail[key] ||
                (
                key === "overview"
                    ? p.desc
                    : key === "stack" && p.stack.length
                    ? p.stack.join(", ")
                    : TBA
                )
            )
            }
        </p>
        `
    ).join("")
    }
```
Sesudah:
```
    ${DETAIL
      .filter(([k]) => project.detail[k] || k === "overview" || (k === "stack" && project.stack.length))
      .map(([k, id, en]) => `<h3 class="detail-title">${T(id, en)}</h3>${body(t(project.detail[k] || (k === "overview" ? project.desc : project.stack.join(", "))))}`)
      .join("")}
```

## 2. Daftar fitur dibuat sebagai bullet list asli
File: `assets/app.js`

Sebelum:
```
function detail(project) {
```
Sesudah:
```
const body = (text) =>
  text.includes("•")
    ? `<ul class="detail-list">${text.split("•").map((x) => x.trim()).filter(Boolean).map((x) => `<li>${x}</li>`).join("")}</ul>`
    : `<p class="detail-text">${text}</p>`;

function detail(project) {
```

## 3. Foto galeri bisa diklik untuk dibuka ukuran penuh
File: `assets/app.js`

Sebelum:
```
.map((image) => shot(image, project.name))
```
Sesudah:
```
.map((image) => image ? `<a href="${image}" target="_blank" rel="noopener">${shot(image, project.name)}</a>` : "")
```

## 4. Link email rusak karena tanpa mailto:
File: `assets/app.js`

Sebelum:
```
<a href="${url}"
```
Sesudah:
```
<a href="${name === "Email" && !url.startsWith("mailto:") ? "mailto:" + url : url}"
```

## 5. Filter tanpa proyek disembunyikan
File: `assets/app.js`

Sebelum:
```
"Research & Innovation"
  ];
```
Sesudah:
```
"Research & Innovation"
  ].filter((c) => c === "All" || DATA.projects.some((p) => p.categories.includes(c)));
```

## 6. Pesan untuk developer tidak lagi tampil ke pengunjung
File: `assets/app.js`

Sebelum:
```
const empty = () =>
  `
    <div class="card">
      ${T(
        "Belum ada data. Tambahkan di assets/content.js.",
        "Nothing here yet. Add it in assets/content.js."
      )}
    </div>
  `;
```
Sesudah:
```
const empty = () => "";
```

## 7. Section tanpa data disembunyikan
File: `assets/app.js`

Sebelum:
```
const sec = (id, title, subtitle, body) =>
  `
```
Sesudah:
```
const sec = (id, title, subtitle, body) =>
  !body.trim() ? "" : `
```

## 8. Menu hanya menampilkan section yang berisi
File: `assets/app.js`

Sebelum:
```
  // Mengatur bahasa halaman
```
Sesudah:
```
  const menuItems = NAV.filter(([id]) => !Array.isArray(DATA[id]) || DATA[id].length);

  // Mengatur bahasa halaman
```

## 9. Menu atas memakai daftar tersaring
File: `assets/app.js`

Sebelum:
```
$("nav").innerHTML = NAV
```
Sesudah:
```
$("nav").innerHTML = menuItems
```

## 10. Menu footer memakai daftar tersaring
File: `assets/app.js`

Sebelum:
```
${NAV
```
Sesudah:
```
${menuItems
```

## 11. 'Currently learning' disembunyikan jika kosong
File: `assets/app.js`

Sebelum:
```
<h3 style="margin-top:28px">
          ${T("Sedang dipelajari", "Currently learning")}
        </h3>

        <div class="row">
          ${tags(DATA.learning) || t(TBA)}
        </div>
```
Sesudah:
```
${DATA.learning.length ? `<h3 style="margin-top:28px">${T("Sedang dipelajari", "Currently learning")}</h3><div class="row">${tags(DATA.learning)}</div>` : ""}
```

## 12. Statistik kosong ('—') disembunyikan
File: `assets/app.js`

Sebelum:
```
]
                .map(
                  (item) =>
```
Sesudah:
```
]
                .filter((item) => item[2])
                .map(
                  (item) =>
```

## 13. Label 'Stack: not set' dihapus
File: `assets/app.js`

Sebelum:
```
${
                        tags(project.stack) ||
                        `<span class="tag">
                          ${T(
                            "Teknologi: belum diisi",
                            "Stack: not set"
                          )}
                        </span>`
                      }
```
Sesudah:
```
${tags(project.stack)}
```

## 14. Placeholder Demo disembunyikan
File: `assets/app.js`

Sebelum:
```
: `<span class="tag">Demo: ${t(TBA)}</span>`
```
Sesudah:
```
: ""
```

## 15. Placeholder GitHub disembunyikan
File: `assets/app.js`

Sebelum:
```
: `<span class="tag">GitHub: ${t(TBA)}</span>`
```
Sesudah:
```
: ""
```

## 16. Deskripsi sertifikat sebelumnya tidak tampil
File: `assets/app.js`

Sebelum:
```
${certification.issuer}, ${certification.date}
                    </button>
```
Sesudah:
```
${certification.issuer}, ${t(certification.date)}
                      <p>${t(certification.description)}</p>
                    </button>
```

## 17. Tanggal sertifikat di popup mengikuti bahasa
File: `assets/app.js`

Sebelum:
```
${certification.issuer}, ${certification.date}
        <br>
        ID: ${certification.credential || "-"}
```
Sesudah:
```
${certification.issuer}, ${t(certification.date)}
        <br>
        ${certification.credential ? "ID: " + certification.credential : t(certification.description)}
```

## 18. Subjudul sertifikat disesuaikan
File: `assets/app.js`

Sebelum:
```
T("Klik untuk memperbesar.", "Click to enlarge.")
```
Sesudah:
```
T("Klik untuk melihat detail.", "Click to see details.")
```

## 19. Formulir tanpa endpoint kini membuka aplikasi email
File: `assets/app.js`

Sebelum:
```
status.textContent = T(
      "Pesan belum terkirim: layanan formulir belum dikonfigurasi.",
      "Message not sent: the form service is not configured yet."
    );

    return;
```
Sesudah:
```
const to = DATA.social.Email.replace("mailto:", "");
    location.href = `mailto:${to}?subject=${encodeURIComponent(data.get("subject"))}&body=${encodeURIComponent(data.get("message") + "\n\n" + data.get("name") + " (" + data.get("email") + ")")}`;

    status.textContent = T(
      "Membuka aplikasi email Anda. Tekan kirim di sana. Jika tidak terbuka, kirim ke " + to,
      "Opening your email app. Press send there. If nothing opens, write to " + to
    );

    return;
```

## 20. Jarak judul dan isi detail proyek dirapikan
File: `assets/style.css`

Sebelum:
```
/* Jarak judul dan daftar fitur */

.project-detail-features-title {
  margin-bottom: 8px;
}

.project-detail-features {
  white-space: pre-line;
  line-height: 1.4;
  margin-top: 12px;
  margin-bottom: 20px;
}
```
Sesudah:
```
.detail-title { margin: 28px 0 6px; }
.detail-text { margin: 0; }
.detail-list { margin: 0; padding-left: 20px; }
.detail-list li { margin-bottom: 6px; }
```

## 21. Email diberi mailto:
File: `assets/content.js`

Sebelum:
```
Email: "arimayadina3@gmail.com"
```
Sesudah:
```
Email: "mailto:arimayadina3@gmail.com"
```

## 22. Periode/tanggal mengikuti bahasa
File: `assets/content.js`

Sebelum:
```
"2026 (Januari – November)"
```
Sesudah:
```
L("2026 (Januari – November)", "2026 (January – November)")
```

## 23. Periode/tanggal mengikuti bahasa
File: `assets/content.js`

Sebelum:
```
"Desember 2026 – Sekarang"
```
Sesudah:
```
L("Desember 2026 – Sekarang", "December 2026 – Present")
```

## 24. Periode/tanggal mengikuti bahasa
File: `assets/content.js`

Sebelum:
```
"May 2024"
```
Sesudah:
```
L("Mei 2024", "May 2024")
```

## 25. Deskripsi sertifikat dibuat dua bahasa
File: `assets/content.js`

Sebelum:
```
description: "Menyelesaikan kursus dasar Software Engineering dengan proyek akhir website profil & galeri responsif menggunakan HTML, CSS (SCSS & Bootstrap), dan JavaScript.",
```
Sesudah:
```
description: L("Menyelesaikan kursus dasar Software Engineering dengan proyek akhir website profil & galeri responsif menggunakan HTML, CSS (SCSS & Bootstrap), dan JavaScript.", "Completed an introductory Software Engineering course with a final project: a responsive profile and gallery website using HTML, CSS (SCSS & Bootstrap), and JavaScript."),
```

## 26. Teks placeholder lebih pantas untuk publik
File: `assets/content.js`

Sebelum:
```
"[Lengkapi data ini]",
  "[Add this information]"
```
Sesudah:
```
"Detail segera hadir.",
  "Details coming soon."
```

## 27. Label '[Kategori proyek]' dihapus
File: `assets/content.js`

Sebelum:
```
label: "[Kategori proyek]"
```
Sesudah:
```
label: ""
```

## 28. Judul tab memuat nama
File: `index.html`

Sebelum:
```
<title>Full-Stack Web Developer Portfolio</title>
```
Sesudah:
```
<title>Dina Arimaya Putri | Full-Stack Web Developer</title>
```

## 29. Deskripsi SEO tidak lagi campur bahasa
File: `index.html`

Sebelum:
```
Full-Stack Web Developer Portfolio: proyek, pengalaman, dan penelitian.
```
Sesudah:
```
Portfolio of Dina Arimaya Putri, Full-Stack Web Developer: projects, experience, and leadership.
```

## 30. Foto SDN 2 Krebet diperkecil
Sebelum: lebar 2880 px, total 2540 KB. Sesudah: lebar 1600 px, total 1288 KB. Nama file tetap.
