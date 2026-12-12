
/* =================================
   DATA HUKUM NEWTON
================================= */

const dataHukum = {
    1: {
        nomor: "HUKUM PERTAMA",
        judul: "Hukum Kelembaman",
        deskripsi: "Benda akan tetap diam atau bergerak lurus beraturan jika resultan gaya yang bekerja padanya sama dengan nol.",
        rumus: "ΣF = 0",
        contoh: "Contoh: Penumpang terdorong ke depan ketika mobil mengerem secara mendadak.",
        gambar: "images/newton-1.jpg",
        alt: "Mobil mengerem mendadak sebagai ilustrasi Hukum Newton I"
    },

    2: {
        nomor: "HUKUM KEDUA",
        judul: "Hukum Percepatan",
        deskripsi: "Percepatan suatu benda berbanding lurus dengan resultan gaya dan berbanding terbalik dengan massanya.",
        rumus: "ΣF = m × a",
        contoh: "Contoh: Troli belanja yang didorong lebih kuat akan mengalami percepatan lebih besar jika massanya tetap.",
        gambar: "https://images.openai.com/static-rsc-4/qoFz7KdpBdGYxgzeVKVNpjF-cJknx_h7qkZMfBC1-zGOzKIYAaLgb-PaSVkJwIaiIHIsqBlqdZdgYuH9p4r2DTbs11ognBVX7PLp7Acbm0M1cA0dMuH6CditbZ_aPZfiZzRdazXUb49bc9OZKvCU57zPUIGbAIzo7AE27KOEQAnrJbtvPqhT0MnfMUbWcd4e?purpose=fullsize",
        alt: "Troli belanja didorong sebagai ilustrasi Hukum Newton II"
    },

    3: {
        nomor: "HUKUM KETIGA",
        judul: "Hukum Aksi Reaksi",
        deskripsi: "Setiap aksi akan menghasilkan reaksi yang sama besar, tetapi arahnya berlawanan.",
        rumus: "F aksi = -F reaksi",
        contoh: "Contoh: Roket bergerak ke atas ketika gas didorong ke bawah.",
        gambar: "https://images.openai.com/static-rsc-4/PnLzj0xK1FNXiM5wcZzOK2WRyA6EfAW6XI3VAh4922hrZhy-r2bq-GcXz8HVBPUpWamqB6gh4LVcE-NF17nFQnowxt5X7PLToOy_4JfD-bd_hHvnwY0ydQ6-iLgzmEsLjtvMlMCF2ajgv0Gj0exdjp4fq5kjP1Fm81GjBsTv_IpLe4cf_lCWQdNVk_rGeQc2?purpose=fullsize",
        alt: "Roket meluncur sebagai ilustrasi Hukum Newton III"
    }
};


/* =================================
   TAB HUKUM NEWTON
================================= */

const tombolHukum = document.querySelectorAll(".law-tab");

const gambarHukum = document.getElementById("gambarHukum");
const nomorHukum = document.getElementById("nomorHukum");
const judulHukum = document.getElementById("judulHukum");
const deskripsiHukum = document.getElementById("deskripsiHukum");
const rumusHukum = document.getElementById("rumusHukum");
const contohHukum = document.getElementById("contohHukum");

function gantiHukum(nomor) {

    const data = dataHukum[nomor];

    nomorHukum.textContent = data.nomor;
    judulHukum.textContent = data.judul;
    deskripsiHukum.textContent = data.deskripsi;
    rumusHukum.textContent = data.rumus;
    contohHukum.textContent = data.contoh;

    gambarHukum.src = data.gambar;
    gambarHukum.alt = data.alt;

    tombolHukum.forEach(tombol => {
        tombol.classList.remove("active");
    });

    document.querySelector(`[data-law="${nomor}"]`)
        .classList.add("active");
}

tombolHukum.forEach(tombol => {

    tombol.addEventListener("click", function () {

        const nomor = this.dataset.law;

        gantiHukum(nomor);

    });

});


/* =================================
   SIMULASI HUKUM NEWTON II
================================= */

const massa = document.getElementById("massa");
const gaya = document.getElementById("gaya");

const nilaiMassa = document.getElementById("nilaiMassa");
const nilaiGaya = document.getElementById("nilaiGaya");
const hasil = document.getElementById("hasil");
const objek = document.getElementById("objek");

function hitungPercepatan() {

    const m = Number(massa.value);
    const f = Number(gaya.value);

    // Rumus percepatan: a = F / m
    const percepatan = f / m;

    nilaiMassa.textContent = m;
    nilaiGaya.textContent = f;
    hasil.textContent = percepatan.toFixed(2);

    // Perubahan visual berdasarkan gaya
    objek.style.transform = `translateX(${Math.min(f * 0.5, 50)}px)`;
}

massa.addEventListener("input", hitungPercepatan);
gaya.addEventListener("input", hitungPercepatan);

// Jalankan pertama kali
hitungPercepatan();


/* =================================
   KUIS INTERAKTIF
================================= */

const soal = [
    {
        pertanyaan: "Hukum Newton I dikenal sebagai hukum apa?",
        pilihan: [
            "Hukum Kelembaman",
            "Hukum Aksi Reaksi",
            "Hukum Percepatan"
        ],
        jawaban: 0
    },

    {
        pertanyaan: "Apa rumus Hukum Newton II?",
        pilihan: [
            "F = m × a",
            "F = m / a",
            "F = a / m"
        ],
        jawaban: 0
    },

    {
        pertanyaan: "Contoh penerapan Hukum Newton III adalah?",
        pilihan: [
            "Buku diam di atas meja",
            "Roket meluncur",
            "Mobil berhenti"
        ],
        jawaban: 1
    }
];

let nomorSekarang = 0;
let skor = 0;
let sudahMenjawab = false;

const pertanyaan = document.getElementById("pertanyaan");
const pilihan = document.getElementById("pilihan");
const nomorSoal = document.getElementById("nomorSoal");
const feedback = document.getElementById("feedback");
const lanjut = document.getElementById("lanjut");
const skorAkhir = document.getElementById("skor");

function tampilkanSoal() {

    const data = soal[nomorSekarang];

    nomorSoal.textContent =
        `PERTANYAAN ${nomorSekarang + 1} / ${soal.length}`;

    pertanyaan.textContent = data.pertanyaan;

    pilihan.innerHTML = "";

    feedback.textContent = "";
    lanjut.disabled = true;
    sudahMenjawab = false;

    data.pilihan.forEach((teks, index) => {

        const tombol = document.createElement("button");

        tombol.className = "option";
        tombol.textContent = teks;

        tombol.addEventListener("click", () => {
            periksaJawaban(index, tombol);
        });

        pilihan.appendChild(tombol);

    });

}

function periksaJawaban(index, tombolDipilih) {

    if (sudahMenjawab) return;

    sudahMenjawab = true;

    const jawabanBenar = soal[nomorSekarang].jawaban;

    const semuaPilihan = document.querySelectorAll(".option");

    semuaPilihan.forEach((tombol, i) => {

        tombol.disabled = true;

        if (i === jawabanBenar) {
            tombol.classList.add("correct");
        }

    });

    if (index === jawabanBenar) {

        skor++;

        feedback.textContent = "Benar! Jawaban kamu tepat.";
        feedback.style.color = "#22995B";

    } else {

        tombolDipilih.classList.add("wrong");

        feedback.textContent = "Belum tepat. Perhatikan jawaban yang benar.";
        feedback.style.color = "#D94A4A";

    }

    lanjut.disabled = false;

}

lanjut.addEventListener("click", () => {

    nomorSekarang++;

    if (nomorSekarang < soal.length) {

        tampilkanSoal();

    } else {

        tampilkanHasil();

    }

});

function tampilkanHasil() {

    nomorSoal.textContent = "KUIS SELESAI";

    pertanyaan.textContent = "Kamu telah menyelesaikan kuis!";

    pilihan.innerHTML = "";

    feedback.textContent = "";

    lanjut.style.display = "none";

    skorAkhir.textContent =
        `Skor kamu: ${skor} dari ${soal.length}`;

}

tampilkanSoal();


/* =================================
   NAVBAR ACTIVE SECTION
================================= */

const semuaLink = document.querySelectorAll(".nav-link");
const semuaSection = document.querySelectorAll("section[id]");

function updateNavbar() {

    let sectionAktif = "home";

    semuaSection.forEach(section => {

        const posisiAtas = section.offsetTop - 150;
        const posisiBawah = posisiAtas + section.offsetHeight;

        if (
            window.scrollY >= posisiAtas &&
            window.scrollY < posisiBawah
        ) {
            sectionAktif = section.id;
        }

    });

    semuaLink.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${sectionAktif}`) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateNavbar);
window.addEventListener("load", updateNavbar);