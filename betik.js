let kavramlar;
const durum = document.querySelector("#durum");

async function kavramlariGetir() {
    durum.textContent="Kavramlar yükleniyor...";
    try {
        const yanit = await fetch("kavramlar.json");
        if (!yanit.ok) throw new Error("HTTP " + yanit.status);
        kavramlar = await yanit.json();
        console.log(kavramlar);
        durum.textContent = "";
    } catch (hata) {
        console.log("Hata:", hata.message);
        durum.textContent = "Kavramlar yüklenemedi. Lütfen sayfayı yenileyin.";
    }
}

kavramlariGetir();