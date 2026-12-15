// ====== Zajednicko za Whiteboard, Visual Board, Kanban i Akvarijum ======
// "Snimi kao PDF" i "Posalji mailom"

// ====== Snimi kao PDF (isto kao Bingo sa vjezbi) ======
function snimiPDF(idElementa, imeFajla) {
    const element = document.getElementById(idElementa);

    const options = {
        margin: 0.3,
        filename: imeFajla,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'landscape' }
    };

    html2pdf().set(options).from(element).save();
}

// ====== Posalji mailom (pop-up kao u Kanbanu sa vjezbi) ======
const mailModal = document.getElementById("mailModal");
const mailInput = document.getElementById("mailInput");

function otvoriMail() {
    mailModal.style.display = "block";
    mailInput.value = "";
    mailInput.focus();
}

function zatvoriMail() {
    mailModal.style.display = "none";
}

function posaljiMail() {
    const adresa = mailInput.value.trim();

    if (adresa === "" || !adresa.includes("@")) {
        alert("Upiši ispravnu e-mail adresu.");
        return;
    }

    const stranica = document.querySelector("h2").textContent;
    const naslov = "IPI Student Fun Zone - " + stranica;
    const tekst = "Pozdrav,\n\nšaljem ti svoj rad sa stranice " + stranica + ".\n" +
                  "PDF (dugme \"Snimi kao PDF\") nalazi se u prilogu.";

    // mailto otvara program za mail sa vec upisanom adresom, naslovom i tekstom
    window.location.href = "mailto:" + adresa +
        "?subject=" + encodeURIComponent(naslov) +
        "&body=" + encodeURIComponent(tekst);

    zatvoriMail();
}

// Zatvori kad se klikne van pop-up prozora
window.addEventListener("click", e => {
    if (e.target === mailModal) {
        zatvoriMail();
    }
});
