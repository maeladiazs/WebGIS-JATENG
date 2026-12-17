// ===== POPUP PETA WebGIS JATENG =====
(function () {
const DATA_POPUP = [
    {kab_kota:"Banjarnegara", umk:2170475, industri:2666, tenaga:31790},
    {kab_kota:"Banyumas", umk:2338410, industri:12341, tenaga:148545},
    {kab_kota:"Batang", umk:2534383, industri:3299, tenaga:61236},
    {kab_kota:"Blora", umk:2238431, industri:2299, tenaga:6365},
    {kab_kota:"Boyolali", umk:2396598, industri:6466, tenaga:168509},
    {kab_kota:"Brebes", umk:2239802, industri:1083, tenaga:129974},
    {kab_kota:"Cilacap", umk:2640248, industri:6345, tenaga:30675},
    {kab_kota:"Demak", umk:2940716, industri:13643, tenaga:151825},
    {kab_kota:"Grobogan", umk:2254090, industri:3574, tenaga:75672},
    {kab_kota:"Jepara", umk:2610224, industri:7813, tenaga:290504},
    {kab_kota:"Karanganyar", umk:2437110, industri:7692, tenaga:164101},
    {kab_kota:"Kebumen", umk:2259874, industri:3583, tenaga:1808},
    {kab_kota:"Kendal", umk:2783455, industri:7729, tenaga:101705},
    {kab_kota:"Klaten", umk:2389873, industri:1588, tenaga:107336},
    {kab_kota:"Kota Magelang", umk:2281230, industri:4767, tenaga:11034},
    {kab_kota:"Kota Pekalongan", umk:2545138, industri:10517, tenaga:31572},
    {kab_kota:"Kota Salatiga", umk:2533583, industri:2164, tenaga:68473},
    {kab_kota:"Kota Semarang", umk:3454827, industri:7347, tenaga:331255},
    {kab_kota:"Kota Surakarta", umk:2416560, industri:1487, tenaga:27216},
    {kab_kota:"Kota Tegal", umk:2376684, industri:2219, tenaga:13945},
    {kab_kota:"Kudus", umk:2680486, industri:5256, tenaga:373541},
    {kab_kota:"Magelang", umk:2467488, industri:20403, tenaga:59469},
    {kab_kota:"Pati", umk:2332350, industri:7423, tenaga:114172},
    {kab_kota:"Pekalongan", umk:2486654, industri:1836, tenaga:85642},
    {kab_kota:"Pemalang", umk:2296140, industri:1760, tenaga:74635},
    {kab_kota:"Purbalingga", umk:2338283, industri:2717, tenaga:112660},
    {kab_kota:"Purworejo", umk:2265938, industri:38691, tenaga:49903},
    {kab_kota:"Rembang", umk:2236169, industri:3630, tenaga:48910},
    {kab_kota:"Semarang", umk:2750136, industri:5524, tenaga:383983},
    {kab_kota:"Sragen", umk:2182200, industri:13822, tenaga:36113},
    {kab_kota:"Sukoharjo", umk:2359488, industri:11631, tenaga:192435},
    {kab_kota:"Tegal", umk:2333586, industri:3445, tenaga:95665},
    {kab_kota:"Temanggung", umk:2246850, industri:3254, tenaga:46419},
    {kab_kota:"Wonogiri", umk:2180588, industri:6006, tenaga:51655},
    {kab_kota:"Wonosobo", umk:2299521, industri:20738, tenaga:25238}
];

const angka = n => n.toLocaleString("id-ID");

// Cari wilayah berdasarkan isi atribut, apa pun nama kolomnya
function cariWilayah(properti) {
    const nilai = Object.values(properti).map(v =>
        String(v).toLowerCase()
            .replace(/^[\d.\s]+/, "")
            .replace(/^(kabupaten|kab\.?)\s+/, "")
            .trim());

    // Kota diperiksa dulu agar Kota Semarang tidak tertukar dengan Semarang
    const kota = DATA_POPUP.find(d =>
        d.kab_kota.startsWith("Kota ") && nilai.includes(d.kab_kota.toLowerCase()));

    return kota || DATA_POPUP.find(d => nilai.includes(d.kab_kota.toLowerCase()));
}

function baris(label, isi) {
    return '<div style="display:flex;justify-content:space-between;gap:18px;' +
        'padding:9px 0;border-bottom:1px solid #e8f1fc">' +
        '<span style="color:#64748b">' + label + '</span>' +
        '<b style="color:#12406f">' + isi + '</b></div>';
}

map.on("popupopen", function (e) {
    const sumber = e.popup._source;
    if (!sumber || !sumber.feature) return;

    const d = cariWilayah(sumber.feature.properties);
    if (!d) return;

    const nama = d.kab_kota.startsWith("Kota ") ? d.kab_kota : "Kabupaten " + d.kab_kota;

    e.popup.setContent(
        '<div style="min-width:230px;font-family:Inter,Arial,sans-serif;font-size:13px">' +
        '<div style="padding:10px 14px;margin-bottom:4px;border-radius:10px;color:#fff;' +
        'background:linear-gradient(135deg,#0f3563,#2563eb)">' +
        '<div style="font-size:16px;font-weight:800">' + nama + '</div>' +
        '<div style="opacity:.85">Provinsi Jawa Tengah</div></div>' +
        baris("UMK 2025", "Rp " + angka(d.umk)) +
        baris("Jumlah Industri", angka(d.industri)) +
        baris("Tenaga Kerja", angka(d.tenaga)) +
        '</div>');
});
})();