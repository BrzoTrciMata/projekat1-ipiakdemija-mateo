// ===== Akvarijum =====
const akvarijum = document.getElementById("akvarijum");
const izbor = document.querySelectorAll(".izbor img");
const bojaVode = document.getElementById("bojaVode");
const brojRiba = document.getElementById("brojRiba");

// kad se klikne slika gore doda se u akvarijum
for (let i = 0; i < izbor.length; i++) {
    izbor[i].addEventListener("click", function () {
        dodajElement(this.getAttribute("src"), this.className);
    });



}



// ===== dodavanje ribe ili ukrasa =====
function dodajElement(slika, vrsta) {
    const div = document.createElement("div");
    div.className = "element " + vrsta;

    const img = document.createElement("img");
    img.src = slika;
    img.draggable = false; // da browser ne vuce sliku sam
    div.appendChild(img);

    div.style.left = Math.random() * (akvarijum.clientWidth - 100) + "px";

    // ribe idu u vodu, a biljke i kamen dole na pijesak
    if (vrsta === "riba") {
        div.style.top = Math.random() * (akvarijum.clientHeight - 200) + "px";
    } else {
        div.style.top = akvarijum.clientHeight - 110 + "px";
    }

    makeDraggable(div);
    akvarijum.appendChild(div);
    osvjeziBroj();
    return div;
}

// ===== pomjeranje i brisanje isto kao u visual boardu =====
function makeDraggable(el) {
    let offsetX, offsetY;

    // pribadaca za brisanje
    const delBtn = document.createElement("button");
    delBtn.textContent = "📌";
    delBtn.className = "delete-btn";
    el.appendChild(delBtn);

    delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        el.remove();
        osvjeziBroj();
    });

    el.addEventListener("mousedown", dragStart);

    function dragStart(e) {
        if (e.target === delBtn) return;
        offsetX = e.clientX - el.offsetLeft;
        offsetY = e.clientY - el.offsetTop;
        document.addEventListener("mousemove", drag);
        document.addEventListener("mouseup", dragEnd);
    }

    function drag(e) {
        e.preventDefault();
        el.style.left = e.clientX - offsetX + "px";
        el.style.top = e.clientY - offsetY + "px";
    }



    function dragEnd() {
        document.removeEventListener("mousemove", drag);
        document.removeEventListener("mouseup", dragEnd);
    }
}

// ===== boja vode =====
bojaVode.addEventListener("input", () => {
    akvarijum.style.backgroundColor = bojaVode.value;
});

// ===== snimi kao PNG (kao u kanbanu) =====
document.getElementById("pngBtn").addEventListener("click", () => {
    html2canvas(akvarijum).then(canvas => {
        const link = document.createElement("a");
        link.download = "Akvarijum.png";
        link.href = canvas.toDataURL();
        link.click();
    });
});

// ===== BONUS: brojac riba =====
function osvjeziBroj() {
    brojRiba.textContent = akvarijum.querySelectorAll(".riba").length;
}

// ===== BONUS: ocisti akvarijum =====
document.getElementById("ocistiBtn").addEventListener("click", () => {
    if (confirm("Očistiti cijeli akvarijum?")) {
        akvarijum.querySelectorAll(".element").forEach(el => el.remove());
        osvjeziBroj();
    }
});

// ===== BONUS: zapamti u localStorage (kao snimi u visual boardu) =====
document.getElementById("zapamtiBtn").addEventListener("click", () => {
    const elementi = [];
    akvarijum.querySelectorAll(".element").forEach(el => {
        elementi.push({
            slika: el.querySelector("img").getAttribute("src"),
            vrsta: el.classList.contains("riba") ? "riba" : "ukras",
            left: el.style.left,
            top: el.style.top
        });
    });
    localStorage.setItem("akvarijum", JSON.stringify(elementi));
    localStorage.setItem("bojaVode", bojaVode.value);
    alert("Akvarijum je zapamćen!");
});

// kad se stranica otvori vrati sta je zapamceno
function ucitajAkvarijum() {
    const podaci = localStorage.getItem("akvarijum");
    if (podaci) {
        const elementi = JSON.parse(podaci);
        elementi.forEach(item => {
            const div = dodajElement(item.slika, item.vrsta);
            div.style.left = item.left;
            div.style.top = item.top;
        });
    }

    const boja = localStorage.getItem("bojaVode");
    if (boja) {
        bojaVode.value = boja;
        akvarijum.style.backgroundColor = boja;
    }
}


ucitajAkvarijum();

// ===== BONUS: mjehurici =====
// svako malo napravi mjehuric na dnu koji ide gore
setInterval(() => {
    const mjehuric = document.createElement("img");
    mjehuric.src = "slike/akvarijum/mjehuric.png";
    mjehuric.className = "mjehuric";
    mjehuric.style.left = Math.random() * (akvarijum.clientWidth - 110) + "px";
    akvarijum.appendChild(mjehuric);

    // kad dodje do vrha obrisi ga
    mjehuric.addEventListener("animationend", () => {
        mjehuric.remove();
    });
}, 800);
