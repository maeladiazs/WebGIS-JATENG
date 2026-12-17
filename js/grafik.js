
// ==================================================
// DATA 35 KABUPATEN/KOTA JAWA TENGAH
// ==================================================

const DATA_GRAFIK = [
    {kab_kota:"Banjarnegara",umk:2170475,industri:2666,tenaga:31790},
    {kab_kota:"Banyumas",umk:2338410,industri:12341,tenaga:148545},
    {kab_kota:"Batang",umk:2534383,industri:3299,tenaga:61236},
    {kab_kota:"Blora",umk:2238431,industri:2299,tenaga:6365},
    {kab_kota:"Boyolali",umk:2396598,industri:6466,tenaga:168509},
    {kab_kota:"Brebes",umk:2239802,industri:1083,tenaga:129974},
    {kab_kota:"Cilacap",umk:2640248,industri:6345,tenaga:30675},
    {kab_kota:"Demak",umk:2940716,industri:13643,tenaga:151825},
    {kab_kota:"Grobogan",umk:2254090,industri:3574,tenaga:75672},
    {kab_kota:"Jepara",umk:2610224,industri:7813,tenaga:290504},
    {kab_kota:"Karanganyar",umk:2437110,industri:7692,tenaga:164101},
    {kab_kota:"Kebumen",umk:2259874,industri:3583,tenaga:1808},
    {kab_kota:"Kendal",umk:2783455,industri:7729,tenaga:101705},
    {kab_kota:"Klaten",umk:2389873,industri:1588,tenaga:107336},
    {kab_kota:"Kota Magelang",umk:2281230,industri:4767,tenaga:11034},
    {kab_kota:"Kota Pekalongan",umk:2545138,industri:10517,tenaga:31572},
    {kab_kota:"Kota Salatiga",umk:2533583,industri:2164,tenaga:68473},
    {kab_kota:"Kota Semarang",umk:3454827,industri:7347,tenaga:331255},
    {kab_kota:"Kota Surakarta",umk:2416560,industri:1487,tenaga:27216},
    {kab_kota:"Kota Tegal",umk:2376684,industri:2219,tenaga:13945},
    {kab_kota:"Kudus",umk:2680486,industri:5256,tenaga:373541},
    {kab_kota:"Magelang",umk:2467488,industri:20403,tenaga:59469},
    {kab_kota:"Pati",umk:2332350,industri:7423,tenaga:114172},
    {kab_kota:"Pekalongan",umk:2486654,industri:1836,tenaga:85642},
    {kab_kota:"Pemalang",umk:2296140,industri:1760,tenaga:74635},
    {kab_kota:"Purbalingga",umk:2338283,industri:2717,tenaga:112660},
    {kab_kota:"Purworejo",umk:2265938,industri:38691,tenaga:49903},
    {kab_kota:"Rembang",umk:2236169,industri:3630,tenaga:48910},
    {kab_kota:"Semarang",umk:2750136,industri:5524,tenaga:383983},
    {kab_kota:"Sragen",umk:2182200,industri:13822,tenaga:36113},
    {kab_kota:"Sukoharjo",umk:2359488,industri:11631,tenaga:192435},
    {kab_kota:"Tegal",umk:2333586,industri:3445,tenaga:95665},
    {kab_kota:"Temanggung",umk:2246850,industri:3254,tenaga:46419},
    {kab_kota:"Wonogiri",umk:2180588,industri:6006,tenaga:51655},
    {kab_kota:"Wonosobo",umk:2299521,industri:20738,tenaga:25238}
];


// ==================================================
// FORMAT ANGKA
// ==================================================

const formatAngka = n =>
    new Intl.NumberFormat("id-ID").format(n);

const formatRupiah = n =>
    "Rp " + formatAngka(n);

const ringkas = n =>
    new Intl.NumberFormat("id-ID", {
        notation: "compact",
        maximumFractionDigits: 2
    }).format(n);


// ==================================================
// JENIS GRAFIK BATANG
// ==================================================

const JENIS = {
    umk: {
        judul: "Perbandingan UMK Kabupaten/Kota",
        deskripsi: "Diurutkan dari UMK tertinggi ke terendah.",
        satuan: "UMK",
        warna: ["#1d4ed8", "#38bdf8"]
    },

    industri: {
        judul: "Jumlah Industri Kabupaten/Kota",
        deskripsi: "Diurutkan dari jumlah industri terbanyak.",
        satuan: "Jumlah Industri",
        warna: ["#047857", "#34d399"]
    },

    tenaga: {
        judul: "Jumlah Tenaga Kerja Kabupaten/Kota",
        deskripsi: "Diurutkan dari jumlah tenaga kerja terbanyak.",
        satuan: "Jumlah Tenaga Kerja",
        warna: ["#6d28d9", "#a78bfa"]
    }
};


// ==================================================
// KELOMPOK UMK UNTUK GRAFIK LINGKARAN
// ==================================================

const KELOMPOK_UMK = [
    {
        nama: "Di bawah Rp 2,3 juta",
        min: 0,
        maks: 2300000,
        warna: "#38bdf8"
    },
    {
        nama: "Rp 2,3 - 2,5 juta",
        min: 2300000,
        maks: 2500000,
        warna: "#2563eb"
    },
    {
        nama: "Rp 2,5 - 2,75 juta",
        min: 2500000,
        maks: 2750000,
        warna: "#f59e0b"
    },
    {
        nama: "Rp 2,75 juta ke atas",
        min: 2750000,
        maks: Infinity,
        warna: "#0c2a52"
    }
];


// ==================================================
// MENGAMBIL ELEMEN HTML
// ==================================================

const el = id => document.getElementById(id);

const pilihGrafik = el("pilihGrafik");
const areaGrafik = el("areaGrafik");
const pesanGrafik = el("pesanGrafik");

const judulGrafik = el("judulGrafik");
const deskripsiGrafik = el("deskripsiGrafik");

const labelGrafik = el("labelGrafik");
const catatanGrafik = el("catatanGrafik");

const canvasGrafik = el("canvasGrafik");

let grafikAktif = null;


// ==================================================
// TAMPILAN TAMBAHAN
// ==================================================

const gaya = document.createElement("style");

gaya.textContent = `
.grafik-page .grafik-container {
    width: 96%;
    max-width: 1360px;
}

.peringkat {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 16px;
    margin-top: 8px;
}

.peringkat div {
    padding: 20px 22px;
    border-radius: 18px;
    color: #fff;
    background: linear-gradient(135deg, #0c2a52, #1d5fa8);
    box-shadow: 0 12px 26px rgba(15,60,120,.2);
}

.peringkat div:first-child {
    background: linear-gradient(135deg, #b45309, #f59e0b);
}

.peringkat small {
    display: block;
    font-size: 14px;
    font-weight: 700;
}

.peringkat strong {
    display: block;
    margin: 6px 0 2px;
    font-size: 28px;
    font-weight: 900;
}
`;

document.head.appendChild(gaya);


// Membuat kartu peringkat

let kartuPeringkat = document.getElementById("kartuPeringkat");

if (!kartuPeringkat && canvasGrafik && canvasGrafik.parentElement) {
    kartuPeringkat = document.createElement("div");
    kartuPeringkat.id = "kartuPeringkat";
    kartuPeringkat.className = "peringkat";
    canvasGrafik.parentElement.before(kartuPeringkat);
}


// ==================================================
// PLUGIN GARIS RATA-RATA
// ==================================================

const garisRata = {
    id: "garisRata",

    afterDatasetsDraw(chart) {
        if (chart.config.type !== "bar") return;

        const data = chart.data.datasets[0].data;

        if (!data.length) return;

        const rata = data.reduce((s, v) => s + v, 0) / data.length;

        const x = chart.scales.x.getPixelForValue(rata);

        const {top, bottom} = chart.chartArea;
        const ctx = chart.ctx;

        ctx.save();

        ctx.strokeStyle = "#e11d48";
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 5]);

        ctx.beginPath();
        ctx.moveTo(x, top);
        ctx.lineTo(x, bottom);
        ctx.stroke();

        ctx.fillStyle = "#e11d48";
        ctx.font = "800 12px sans-serif";
        ctx.textAlign = "center";

        ctx.fillText("Rata-rata", x, top - 8);

        ctx.restore();
    }
};


// ==================================================
// PLUGIN LABEL ANGKA BATANG
// ==================================================

const labelNilai = {
    id: "labelNilai",

    afterDatasetsDraw(chart) {
        if (chart.config.type !== "bar") return;

        const ctx = chart.ctx;

        ctx.save();

        ctx.font = "700 13px sans-serif";
        ctx.fillStyle = "#334155";
        ctx.textBaseline = "middle";

        chart.getDatasetMeta(0).data.forEach((batang, i) => {
            ctx.fillText(
                ringkas(chart.data.datasets[0].data[i]),
                batang.x + 6,
                batang.y
            );
        });

        ctx.restore();
    }
};


// ==================================================
// GRAFIK BATANG
// ==================================================

function buatGrafikBatang(jenis) {

    const info = JENIS[jenis];

    const urut = [...DATA_GRAFIK].sort(
        (a, b) => b[jenis] - a[jenis]
    );

    const format = jenis === "umk" ? formatRupiah : formatAngka;

    judulGrafik.textContent = info.judul;
    deskripsiGrafik.textContent = info.deskripsi;
    labelGrafik.textContent = info.satuan.toUpperCase();

    const atas = urut[0];
    const bawah = urut[urut.length - 1];

    const rata = Math.round(
        urut.reduce((s, d) => s + d[jenis], 0) / urut.length
    );

    catatanGrafik.textContent =
        "Tertinggi: " + atas.kab_kota + " (" +
        format(atas[jenis]) + "). Terendah: " +
        bawah.kab_kota + " (" + format(bawah[jenis]) +
        "). Rata-rata: " + format(rata) + ".";

    canvasGrafik.parentElement.style.height = "1300px";

    kartuPeringkat.innerHTML = urut.slice(0, 3).map((d, i) => `
        <div>
            <small>Peringkat ${i + 1} · ${d.kab_kota}</small>
            <strong>${format(d[jenis])}</strong>
        </div>
    `).join("");

    kartuPeringkat.style.display = "grid";

    grafikAktif = new Chart(canvasGrafik, {
        type: "bar",

        data: {
            labels: urut.map(d => d.kab_kota),

            datasets: [{
                label: info.satuan,

                data: urut.map(d => d[jenis]),

                backgroundColor(context) {
                    if (context.dataIndex < 3) return "#f59e0b";

                    const area = context.chart.chartArea;

                    if (!area) return info.warna[0];

                    const g = context.chart.ctx.createLinearGradient(
                        area.left, 0, area.right, 0
                    );

                    g.addColorStop(0, info.warna[0]);
                    g.addColorStop(1, info.warna[1]);

                    return g;
                },

                borderRadius: 8,
                barPercentage: 0.86,
                categoryPercentage: 0.9
            }]
        },

        options: {
            indexAxis: "y",
            responsive: true,
            maintainAspectRatio: false,

            layout: {
                padding: {
                    right: 70,
                    top: 24
                }
            },

            animation: {
                duration: 900,
                easing: "easeOutQuart"
            },

            plugins: {
                legend: {
                    display: false
                },

                tooltip: {
                    backgroundColor: "#0c2a52",
                    padding: 12,
                    cornerRadius: 10,

                    callbacks: {
                        label: c => format(c.raw)
                    }
                }
            },

            scales: {
                x: {
                    beginAtZero: true,
                    border: {display: false},
                    grid: {
                        color: "rgba(30,90,160,.08)"
                    },

                    ticks: {
                        maxTicksLimit: 6,
                        font: {size: 13},
                        callback: v => ringkas(v)
                    }
                },

                y: {
                    border: {display: false},
                    grid: {display: false},

                    ticks: {
                        autoSkip: false,
                        color: "#0c2a52",
                        font: {
                            size: 13,
                            weight: "600"
                        }
                    }
                }
            }
        },

        plugins: [labelNilai, garisRata]
    });
}


// ==================================================
// PERHITUNGAN KORELASI PEARSON
// ==================================================

function hitungR(kunci) {

    const n = DATA_GRAFIK.length;

    const mx = DATA_GRAFIK.reduce(
        (s, d) => s + d.umk, 0
    ) / n;

    const my = DATA_GRAFIK.reduce(
        (s, d) => s + d[kunci], 0
    ) / n;

    let sxy = 0;
    let sxx = 0;
    let syy = 0;

    DATA_GRAFIK.forEach(d => {

        sxy += (d.umk - mx) * (d[kunci] - my);

        sxx += (d.umk - mx) ** 2;

        syy += (d[kunci] - my) ** 2;

    });

    const penyebut = Math.sqrt(sxx * syy);

    return penyebut === 0 ? 0 : sxy / penyebut;
}


// ==================================================
// GRAFIK LINGKARAN KORELASI
// ==================================================

function buatGrafikLingkaran(jenis) {

    const kunci = jenis === "korelasiIndustri"
        ? "industri"
        : "tenaga";

    const nama = kunci === "industri"
        ? "Jumlah Industri"
        : "Jumlah Tenaga Kerja";

    const r = hitungR(kunci);

    const nilaiR = Math.abs(r);

    const kuat = nilaiR < 0.2 ? "sangat lemah" :
        nilaiR < 0.4 ? "lemah" :
        nilaiR < 0.6 ? "sedang" :
        nilaiR < 0.8 ? "kuat" : "sangat kuat";


    // Mengelompokkan data berdasarkan UMK

    const kelompok = KELOMPOK_UMK.map(k => {

        const anggota = DATA_GRAFIK.filter(d =>
            d.umk >= k.min && d.umk < k.maks
        );

        return {
            ...k,
            banyak: anggota.length,
            jumlah: anggota.reduce(
                (total, d) => total + d[kunci], 0
            )
        };
    });


    const total = kelompok.reduce(
        (s, k) => s + k.jumlah, 0
    );


    // Judul grafik

    judulGrafik.textContent =
        "Korelasi UMK dengan " + nama;

    deskripsiGrafik.textContent =
        "Distribusi " + nama.toLowerCase() +
        " berdasarkan kelompok UMK di Jawa Tengah.";

    labelGrafik.textContent =
        "r = " + r.toFixed(3).replace(".", ",");


    // Keterangan hasil korelasi

    catatanGrafik.innerHTML =
        "<strong>Hasil Korelasi Pearson:</strong> " +
        "r = " + r.toFixed(3).replace(".", ",") +
        ". Hubungan " + (r >= 0 ? "positif" : "negatif") +
        " dengan tingkat kekuatan " + kuat + ". " +
        "Korelasi menunjukkan hubungan antarvariabel, " +
        "bukan hubungan sebab-akibat.";


    // Kartu ringkasan

    kartuPeringkat.innerHTML = `
        <div>
            <small>Total ${nama}</small>
            <strong>${formatAngka(total)}</strong>
        </div>

        <div>
            <small>Jumlah Wilayah</small>
            <strong>35</strong>
        </div>

        <div>
            <small>Koefisien Pearson</small>
            <strong>${r.toFixed(3).replace(".", ",")}</strong>
        </div>
    `;

    kartuPeringkat.style.display = "grid";


    // Ukuran diagram lingkaran

    canvasGrafik.parentElement.style.height = "520px";


    // Membuat diagram lingkaran

    grafikAktif = new Chart(canvasGrafik, {

        type: "pie",

        data: {
            labels: kelompok.map(k =>
                k.nama + " (" + k.banyak + " wilayah)"
            ),

            datasets: [{
                label: nama,

                data: kelompok.map(k => k.jumlah),

                backgroundColor: kelompok.map(k => k.warna),

                borderColor: "#ffffff",
                borderWidth: 4,
                hoverOffset: 16
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            layout: {
                padding: 20
            },

            animation: {
                animateRotate: true,
                duration: 1000
            },

            plugins: {
                legend: {
                    display: true,
                    position: "bottom",

                    labels: {
                        usePointStyle: true,
                        pointStyle: "circle",
                        padding: 18,

                        font: {
                            size: 13,
                            weight: "600"
                        }
                    }
                },

                tooltip: {
                    backgroundColor: "#0c2a52",
                    padding: 14,
                    cornerRadius: 10,

                    callbacks: {
                        label(context) {

                            const nilai = context.raw;

                            const persen = total > 0
                                ? (nilai / total * 100).toFixed(2)
                                : 0;

                            return [
                                nama + ": " + formatAngka(nilai),
                                "Persentase: " + persen + "%",
                                "Wilayah: " +
                                kelompok[context.dataIndex].banyak
                            ];
                        }
                    }
                }
            }
        }
    });
}


// ==================================================
// EVENT LISTENER DROPDOWN
// ==================================================

function tampilkanGrafik(pilihan) {

    if (!pilihan) {

        if (grafikAktif) {
            grafikAktif.destroy();
            grafikAktif = null;
        }

        areaGrafik.style.display = "none";
        pesanGrafik.style.display = "block";
        kartuPeringkat.style.display = "none";

        return;
    }

    if (typeof Chart === "undefined") {
        console.error("Chart.js belum dimuat!");
        return;
    }

    if (grafikAktif) {
        grafikAktif.destroy();
        grafikAktif = null;
    }

    areaGrafik.style.display = "block";
    pesanGrafik.style.display = "none";

    if (JENIS[pilihan]) {

        buatGrafikBatang(pilihan);

    } else if (
        pilihan === "korelasiIndustri" ||
        pilihan === "korelasiTenaga"
    ) {

        buatGrafikLingkaran(pilihan);

    } else {

        console.error("Pilihan grafik tidak dikenal:", pilihan);
    }
}


// ==================================================
// MENJALANKAN GRAFIK
// ==================================================

if (
    pilihGrafik &&
    areaGrafik &&
    pesanGrafik &&
    canvasGrafik &&
    canvasGrafik.parentElement &&
    kartuPeringkat
) {

    pilihGrafik.addEventListener("change", function() {
        tampilkanGrafik(this.value);
    });

    if (pilihGrafik.value) {
        tampilkanGrafik(pilihGrafik.value);
    }

} else {

    console.error(
        "Elemen grafik tidak ditemukan. Periksa kembali ID pada grafik.html."
    );
}
