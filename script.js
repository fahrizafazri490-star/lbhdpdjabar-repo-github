/* ==============================
   MENU NAVIGASI MOBILE
============================== */

const navToggle = document.getElementById("navToggle");
const primaryNav = document.getElementById("primaryNav");

if (navToggle && primaryNav) {

    navToggle.addEventListener("click", function () {

        const isOpen = primaryNav.classList.toggle("is-open");

        navToggle.setAttribute("aria-expanded", String(isOpen));

    });


    // Tutup menu setelah salah satu link diklik
    const navLinks = primaryNav.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            primaryNav.classList.remove("is-open");

            navToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* ==============================
   TAHUN OTOMATIS FOOTER
============================== */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* ==============================
   FORMULIR PENDAFTARAN
   KIRIM KE WHATSAPP
============================== */

const joinForm = document.getElementById("joinForm");

if (joinForm) {

    joinForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Ambil data dari formulir
        const nama = document.getElementById("nama").value.trim();

        const telepon = document.getElementById("telepon").value.trim();

        const email = document.getElementById("email").value.trim();

        const profesi = document.getElementById("profesi").value;

        const alamat = document.getElementById("alamat").value.trim();

        const alasan = document.getElementById("alasan").value.trim();


        // Nomor WhatsApp LBH JABAR
        const nomorWhatsApp = "6283874799093";


        // Susun pesan WhatsApp
        const pesan = `
Halo LBH JABAR, saya ingin mendaftar sebagai anggota.

DATA PENDAFTARAN

Nama Lengkap: ${nama}

Nomor WhatsApp: ${telepon}

Email: ${email || "-"}

Status / Profesi: ${profesi}

Alamat Domisili:
${alamat}

Alasan Bergabung:
${alasan || "-"}

Mohon informasi lebih lanjut mengenai proses keanggotaan LBH JABAR.

Terima kasih.
        `;


        // Buat URL WhatsApp
        const urlWhatsApp =
            "https://wa.me/" +
            nomorWhatsApp +
            "?text=" +
            encodeURIComponent(pesan);


        // Buka WhatsApp di tab baru
        const whatsappWindow = window.open(
            urlWhatsApp,
            "_blank",
            "noopener,noreferrer"
        );

        // Beri peringatan jika browser memblokir tab baru
        if (!whatsappWindow) {
            window.location.href = urlWhatsApp;
        }

    });

}