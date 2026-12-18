let kavramlar;
const durum = document.querySelector("#durum");

async function kavramlariGetir() {
    durum.textContent = "Kavramlar yükleniyor...";
    try {
        const yanit = await fetch("kavramlar.json");
        if (!yanit.ok) throw new Error("HTTP " + yanit.status);
        kavramlar = await yanit.json();
        kartlariCiz(kavramlar);
        console.log(kavramlar);
        durum.textContent = "";
    } catch (hata) {
        console.log("Hata:", hata.message);
        durum.textContent = "Kavramlar yüklenemedi. Lütfen sayfayı yenileyin.";
    }
}

kavramlariGetir();

function kartlariCiz(liste){
    const kutu= document.querySelector("#kavramlar");
    kutu.textContent="";

    for(const kavram of liste){
        const kart = document.createElement("article");
        const baslik= document.createElement("h2");
        const yazi = document.createElement("p");

        baslik.textContent = kavram.terim;
        yazi.textContent= kavram.tanim;

        kart.appendChild(baslik);
        kart.appendChild(yazi);
        kutu.appendChild(kart);
    }
}