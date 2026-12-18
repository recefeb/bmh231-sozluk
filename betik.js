let kavramlar;
async function kavramlariGetir() {
    try {
        const yanit = await fetch("kavramlar.json");
        if (!yanit.ok) throw new Error("HTTP " + yanit.status);
        kavramlar = await yanit.json();
        console.log(kavramlar);
    } catch (hata) {
        console.log("Hata:", hata.message);
    }
}

kavramlariGetir();