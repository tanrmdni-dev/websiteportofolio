# Personal Portfolio Website - UAS Desain Web

Website portofolio 5 halaman (Home, About, Services, Gallery, Contact) dengan HTML5, CSS3, dan JavaScript murni.

## Struktur
index.html, about.html, services.html, gallery.html, contact.html, css/style.css, js/script.js, images/

## Menjalankan
Buka `index.html` di browser (klik dua kali), atau di VS Code pakai ekstensi Live Server.

## Mengisi data diri
Data diri sudah terisi. Untuk menampilkan link GitHub, isi `GITHUB_URL` di js/script.js.
Foto profil: simpan sebagai `images/profile.jpg`.
Foto galeri: simpan sebagai `images/gallery-1.jpg` ... `gallery-5.jpg`.
Foto proyek (opsional): `images/project-1.jpg` ... `project-4.jpg` (rasio 16:9). Bila kosong, tampil inisial proyek.
CV PDF: file `CV-Tania-Ramadhani.pdf` di folder utama (tombol Download CV (PDF) di Home).

## Upload ke GitHub
1. Buat repositori baru di github.com, misalnya `personal-portfolio` (Public).
2. Di folder proyek, jalankan:
   git init
   git add .
   git commit -m "Personal portfolio UAS Desain Web"
   git branch -M main
   git remote add origin https://github.com/USERNAME/personal-portfolio.git
   git push -u origin main

## Hosting
GitHub Pages: repositori > Settings > Pages > Source: Deploy from a branch > Branch: main, folder / (root) > Save. Link: https://USERNAME.github.io/personal-portfolio/
Netlify: login di netlify.com > Add new site > Deploy manually > seret folder proyek.

## Checklist pengujian
- Semua menu navbar membuka halaman yang benar; menu aktif ter-highlight.
- Perkecil jendela di bawah 860px: tombol hamburger membuka dan menutup menu.
- Tombol mode gelap/terang berfungsi dan tersimpan setelah refresh.
- Scroll: kartu muncul, skill bar dan angka statistik beranimasi.
- Tombol Back to Top muncul setelah scroll 400px.
- Download CV mengunduh file CV-Portfolio.txt.
- Gallery: tombol filter menyaring foto; klik foto membuka lightbox; Esc menutup.
- Contact: kirim form kosong menampilkan pesan error; isian valid menampilkan pesan sukses.
- Cek tampilan di desktop, tablet, dan HP (DevTools > toggle device toolbar, F12).
