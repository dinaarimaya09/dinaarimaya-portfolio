# Portofolio Full-Stack Web Developer
HTML, CSS, dan JavaScript murni. Tanpa Composer, npm, database, `.env`, atau migrasi.
Bahasa default: Inggris; bisa diganti ke Indonesia (pilihan disimpan di browser).

## Struktur
- `index.html`: kerangka halaman dan SEO
- `assets/content.js`: seluruh data portofolio
- `assets/app.js`: tampilan section, terjemahan antarmuka, filter, detail, formulir
- `assets/style.css`: warna dan layout
- `assets/cv-id.pdf`, `assets/cv-en.pdf`: CV (masih placeholder)

## Menjalankan di macOS
1. Kebutuhan: browser modern dan Python 3. Cek dengan `python3 --version`. Jika belum ada, jalankan `xcode-select --install` atau unduh dari python.org.
2. Ekstrak ZIP (klik dua kali, atau perintah di bawah).

```bash
cd ~/Downloads                 # masuk ke folder unduhan
unzip portfolio.zip            # ekstrak, menghasilkan folder portfolio
cd portfolio                   # masuk ke folder proyek
python3 -m http.server 8000    # jalankan server lokal
```

3. Buka http://localhost:8000
4. Hentikan server dengan `Control + C`.

## Jika ada masalah
- `command not found: python3`: lakukan langkah 1.
- `Address already in use`: pakai `python3 -m http.server 8001`, buka port 8001.
- `No such file or directory`: cek nama ZIP dengan `ls`. Jika Safari sudah mengekstraknya, langsung `cd portfolio`.
- Perubahan tidak muncul: tekan `Command + Shift + R`.
- Halaman kosong setelah mengedit: biasanya ada koma atau tanda kutip yang hilang di `content.js`. Lihat pesan di Console browser.

## Formulir kontak
Daftar di layanan formulir (misalnya Formspree), lalu isi `formEndpoint` di `assets/content.js`. Sebelum diisi, pesan tidak terkirim.

## Online
Unggah seluruh isi folder ke hosting statis (GitHub Pages, Netlify, atau Vercel).
