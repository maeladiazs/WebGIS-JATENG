const mapOptions = document.querySelectorAll(".map-option");
const mapFrame = document.getElementById("mapFrame");
const mapTitle = document.getElementById("mapTitle");
const mapDescription = document.getElementById("mapDescription");
const btnUnduh = document.getElementById("btnUnduh");

const mapFiles = {
    "umk": "../maps/PETA UMK/index.html",
    "industri": "../maps/PETA INDUSTRI/index.html",
    "tenaga-kerja": "../maps/PETA TENAGA KERJA/index.html"
};

const downloadFiles = {
    "umk": "../download/peta-umk.png",
    "industri": "../download/peta-industri.png",
    "tenaga-kerja": "../download/peta-tenaga-kerja.png"
};

// Ganti peta saat kartu diklik
mapOptions.forEach(option => {
    option.addEventListener("click", function () {
        mapOptions.forEach(item => item.classList.remove("active"));
        this.classList.add("active");

        mapTitle.textContent = this.dataset.title;
        mapDescription.textContent = this.dataset.description;
        mapFrame.src = mapFiles[this.dataset.map];
        btnUnduh.href = downloadFiles[this.dataset.map];
    });
});

// Tombol layar penuh
document.getElementById("btnPenuh").addEventListener("click", function () {
    if (document.fullscreenElement) {
        document.exitFullscreen();
    } else {
        document.getElementById("mapPanel").requestFullscreen();
    }
});

// Ubah tulisan tombol saat masuk/keluar layar penuh
document.addEventListener("fullscreenchange", function () {
    document.getElementById("btnPenuh").textContent =
        document.fullscreenElement ? "✕ Keluar (Esc)" : "⛶ Keluar Layar Penuh";
});