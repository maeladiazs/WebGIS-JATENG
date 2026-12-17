// NAVBAR MOBILE

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("show");

        if (navMenu.classList.contains("show")) {
            menuToggle.innerHTML = "✕";
        } else {
            menuToggle.innerHTML = "☰";
        }
    });
}

// TAHUN OTOMATIS

document.querySelectorAll(".current-year").forEach(function (element) {
    element.textContent = new Date().getFullYear();
});

// ===== SAPAAN SESUAI WAKTU (tempel di paling bawah main.js) =====
(function () {
    const jam = new Date().getHours();
    const [emoji, teks] =
        jam >= 4 && jam < 11 ? ["🌅", "Selamat pagi"] :
        jam >= 11 && jam < 15 ? ["☀️", "Selamat siang"] :
        jam >= 15 && jam < 18 ? ["🌇", "Selamat sore"] :
        ["🌙", "Selamat malam"];

    const kotak = document.createElement("div");
    kotak.setAttribute("role", "status");
    kotak.style.cssText =
        "position:fixed;right:20px;bottom:20px;z-index:9999;display:flex;align-items:center;gap:12px;" +
        "padding:12px 20px;background:#fff;color:#12406f;border:1px solid #bfdbfe;border-radius:50px;" +
        "box-shadow:0 14px 34px rgba(15,60,120,.2);font-weight:800;font-size:14px;" +
        "transition:opacity .6s, transform .6s;";
    kotak.innerHTML = '<span style="font-size:30px">' + emoji + "</span><span>" + teks + "!</span>";
    document.body.appendChild(kotak);

    // hilang sendiri setelah 8 detik
    setTimeout(function () {
        kotak.style.opacity = "0";
        kotak.style.transform = "translateY(20px)";
        setTimeout(function () { kotak.remove(); }, 600);
    }, 8000);
})();