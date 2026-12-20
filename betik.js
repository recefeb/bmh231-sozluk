let kavramlar;
let seciliHafta = "hepsi";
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

function kartlariCiz(liste) {
    const kutu = document.querySelector("#kavramlar");
    kutu.textContent = "";

    for (const kavram of liste) {
        const kart = document.createElement("article");

        const baslik = document.createElement("h2");
        baslik.textContent = kavram.terim;

        const yazi = document.createElement("p");
        yazi.className = "tanim";
        yazi.textContent = kavram.tanim;

        const ingilizce = document.createElement("p");
        ingilizce.className = "ingilizce";
        ingilizce.textContent = kavram.ingilizce;

        const ust = document.createElement("div");
        ust.className = "kart-ust";

        const numara = document.createElement("span");
        numara.textContent = "#" + kavram.id;
        numara.className = "numara";

        const hafta = document.createElement("span");
        hafta.textContent = kavram.hafta + ". hafta";
        hafta.className = "hafta";

        const ornek = document.createElement("div");
        ornek.className = "ornek";
        ornek.classList.add("gizli");

        const etiket = document.createElement("span");
        etiket.textContent = "ÖRNEK";
        etiket.className = "etiket";

        const kod = document.createElement("code");
        kod.textContent = kavram.ornek;

        const gizleDugmesi = document.createElement("button");
        gizleDugmesi.textContent = "Örneği Göster";
        gizleDugmesi.addEventListener("click", function () {
           const gizlendi = ornek.classList.toggle("gizli");
           gizleDugmesi.textContent = gizlendi ? "Örneği Göster" : "Örneği Gizle";
        });

        kart.appendChild(ust);
        ust.appendChild(numara);
        ust.appendChild(hafta);

        kart.appendChild(baslik);
        kart.appendChild(ingilizce);
        kart.appendChild(yazi);

        kart.appendChild(gizleDugmesi);
        kart.appendChild(ornek);
        ornek.appendChild(etiket);
        ornek.appendChild(kod);

        kutu.appendChild(kart);

    }
    const sayac = document.querySelector("#sayac");
    sayac.textContent = liste.length + " kavram gösteriliyor";
    if (liste.length === 0) {
        durum.textContent = "Aramanıza uygun kavram yok.";
    } else {
        durum.textContent = "";
    }
}

function kavramlariSuz() {
    const aranan = aramaKutusu.value.toLocaleLowerCase("tr");

    const sonuc = kavramlar.filter(function (kavram) {
        const aramaUygun = kavram.terim.toLocaleLowerCase("tr").includes(aranan)
            || kavram.tanim.toLocaleLowerCase("tr").includes(aranan);

        const haftaUygun = seciliHafta === "hepsi" || kavram.hafta === Number(seciliHafta);
        return aramaUygun && haftaUygun;
    });
    kartlariCiz(sonuc);
}

const aramaKutusu = document.querySelector("#kavram-ara");
aramaKutusu.addEventListener("input", function () {
    kavramlariSuz();
});

const haftaDugmeleri = document.querySelectorAll(".dugmeler button");
for (const dugme of haftaDugmeleri) {
    dugme.addEventListener("click", function () {
        for (const d of haftaDugmeleri) {
            d.classList.remove("secili");
        }
        dugme.classList.add("secili");
        seciliHafta = dugme.dataset.hafta;
        kavramlariSuz();
    });
}
