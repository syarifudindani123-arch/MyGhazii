/* script.js – dipakai oleh index.html dan belajar.html */

/* 1. HAMBURGER MENU (mobile): buka/tutup menu saat tombol diklik */
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
navToggle.addEventListener("click", () => {
  const terbuka = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", terbuka);
});
navMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navMenu.classList.remove("open")));
/* Smooth scroll sudah diatur lewat CSS: html { scroll-behavior: smooth } */

/* 2. BAYANGAN NAVBAR: muncul setelah halaman di-scroll sedikit */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => navbar.classList.toggle("scrolled", window.scrollY > 10));

/* 3. ANIMASI MUNCUL SAAT SCROLL: beri class "show" ketika section terlihat */
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const pengamat = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("show"); pengamat.unobserve(e.target); } });
  }, { threshold: 0.12 });
  items.forEach((el) => pengamat.observe(el));
} else {
  items.forEach((el) => el.classList.add("show")); // browser lama: langsung tampil
}

/* 4. GAMBAR GAGAL DIMUAT / KOSONG: ganti dengan kotak teks sederhana */
function tampilkanFallback(img) {
  const kotak = document.createElement("div");
  kotak.className = "img-fallback";
  kotak.textContent = "Gambar belum ditambahkan";
  img.replaceWith(kotak);
}
document.querySelectorAll("img").forEach((img) => {
  if (!img.getAttribute("src")) { tampilkanFallback(img); return; }  // src kosong
  img.addEventListener("error", () => tampilkanFallback(img));       // gagal dimuat
  if (img.complete && img.naturalWidth === 0) tampilkanFallback(img);
});

/* 5. HALAMAN BELAJAR (belajar.html): klik materi di sidebar -> tampil di kanan */
const tombolMateri = document.querySelectorAll(".materi-btn");
if (tombolMateri.length) {
  const frame = document.getElementById("viewerFrame");
  const judul = document.getElementById("viewerTitle");
  const linkBuka = document.getElementById("viewerOpen");
  const pengantar = document.getElementById("viewerIntro");
  const sidebarBody = document.getElementById("sidebarBody");

  function tampilkanMateri(tombol) {
    tombolMateri.forEach((t) => t.classList.remove("active"));
    tombol.classList.add("active");
    judul.textContent = tombol.dataset.title;
    pengantar.textContent = tombol.dataset.intro || "";  // teks pengantar sebelum video
    pengantar.hidden = !tombol.dataset.intro;
    frame.style.aspectRatio = tombol.dataset.ratio;  // bentuk bingkai: kotak / lebar / vertikal
    frame.style.maxWidth = tombol.dataset.max;
    frame.src = tombol.dataset.src;
    linkBuka.href = tombol.dataset.open;
    sidebarBody.classList.remove("open");            // tutup menu di mobile
  }
  tombolMateri.forEach((t) => t.addEventListener("click", () => tampilkanMateri(t)));
  document.getElementById("sidebarToggle").addEventListener("click", () => sidebarBody.classList.toggle("open"));

  /* Buka bab dari link di landing page (belajar.html#bab-3), atau materi pertama */
  function bukaDariAlamat() {
    const detail = location.hash ? document.querySelector("details" + location.hash) : null;
    if (detail) { detail.open = true; tampilkanMateri(detail.querySelector(".materi-btn")); window.scrollTo(0, 0); }
    else if (!frame.getAttribute("src")) tampilkanMateri(tombolMateri[0]);
  }
  window.addEventListener("hashchange", bukaDariAlamat);
  bukaDariAlamat();
}
