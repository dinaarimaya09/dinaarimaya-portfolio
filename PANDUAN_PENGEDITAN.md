# Panduan Pengeditan
Teks dua bahasa ditulis `L("Indonesia","English")`. Simpan file, lalu muat ulang browser.

| Informasi yang ingin diubah | Lokasi file | Bagian yang diubah | Keterangan |
|---|---|---|---|
| Nama, gelar, inisial | `assets/content.js` | `profile.name`, `title`, `initials` | Ganti teks di dalam tanda kutip |
| Foto profil | `assets/content.js` | `profile.photo` | Simpan `assets/photo.jpg` (rasio 4:5, sekitar 800×1000, di bawah 300 KB), isi `"assets/photo.jpg"` |
| Deskripsi diri | `assets/content.js` | `profile.intro`, `about.text`, `about.highlights`, `about.quote` | Isi kedua bahasa |
| CV | `assets/` | `cv-id.pdf`, `cv-en.pdf` | Timpa dengan nama file yang sama |
| IPK dan statistik | `assets/content.js` | `profile.stats` | Contoh `gpa:"..."`; kosong tampil sebagai "—" |
| Status magang | `assets/content.js` | `profile.available` | `true` tampil, `false` sembunyi |
| Skills | `assets/content.js` | `skills` | Tambah atau hapus nama dalam daftar |
| Sedang dipelajari | `assets/content.js` | `learning` | Contoh `["..."]` |
| Pengalaman | `assets/content.js` | `experience` | Tambah objek (contoh di bawah) |
| Proyek | `assets/content.js` | `projects` | Salin satu blok; `slug` unik (huruf, angka, tanda hubung); isi `categories`, `desc`, `stack` |
| Gambar, demo, repo proyek | `assets/content.js` | `image`, `gallery`, `demo`, `repo` | Simpan gambar di `assets/` (16:9) |
| Studi kasus proyek | `assets/content.js` | `detail` | Kunci: `overview, background, problem, solution, features, stack, role, process, challenges` |
| Pendidikan | `assets/content.js` | `education` | Format sama dengan pengalaman |
| Organisasi, kepemimpinan | `assets/content.js` | `organization`, `leadership` | Format sama dengan pengalaman |
| Penelitian | `assets/content.js` | `research` | `title, field, status, background, objectives, problem, method, dataset, tools, findings, link` |
| Sertifikasi | `assets/content.js` | `certifications` | `name, issuer, date, credential, image, verify, pdf` |
| Kontak dan media sosial | `assets/content.js` | `social`, `formEndpoint` | Email ditulis `"mailto:..."` |
| Warna dan tampilan | `assets/style.css` | variabel di `:root` | Ganti kode warna |
| Teks judul, menu, tombol | `assets/app.js` | `NAV`, `DETAIL`, `T("Indonesia","English")` | Ubah kedua bahasa |
| Bahasa default | `assets/app.js` | `lang="en"` dan `\|\|"en"` | Ganti keduanya menjadi `id` bila perlu; ubah juga `lang` di `index.html` |
| Judul tab dan SEO | `index.html` | `<title>`, tag `meta` | Tambahkan nama Anda |
| Tagline footer | `assets/app.js` | fungsi `render` | Cari "Building meaningful" |

## Contoh pengalaman
```js
experience:[
 {title:"[Nama organisasi]", role:L("[Jabatan]","[Role]"), period:"[Periode]",
  desc:L("[Deskripsi]","[Description]"),
  points:[L("[Kontribusi]","[Contribution]")], skills:["[Skill]"]}
],
```
