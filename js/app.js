const soruListesi = [
  new Soru("JavaScript nedir?", ["Programlama dili", "Veritabanı", "İşletim sistemi", "Tarayıcı"], 0),
  new Soru("HTML ne için kullanılır?", ["Stil vermek", "Yapılandırmak", "Programlamak", "Veritabanı yönetimi"], 1),
  new Soru("CSS'in açılımı nedir?", ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style System", "Colorful Style Sheets"], 0),
  new Soru("Hangi etiket HTML'de başlık oluşturur?", ["<div>", "<h1>", "<p>", "<span>"], 1),
];

const quiz = new Quiz(soruListesi);

// İlk ekran yazısı
document.querySelector(".card-body").innerHTML =
  '<div class="alert alert-info">Sınavı İleri Tuşu İle Başlat</div>';

document.querySelector(".kacinciSoru").innerHTML =
  `${quiz.soruIndex}/${quiz.sorular.length}`;


let dogruSayisi = 0;
let secimYapildi = false;
let secilenSecenekIndex = null;


// SÜRE
const TOPLAM_SURE = 300; // 5 dakika
let kalanSure = TOPLAM_SURE;
let sureInterval = null;

// İLERİ BUTONU
document.querySelector(".btnSoruGetir").addEventListener("click", onNextClick);

function onNextClick() {
  // 1) İlk tık: timer başlasın + ilk soru gelsin
  if (quiz.soruIndex === 0) {
    sureBaslat();
    showNextQuestion();
    return;
  }

  // 2) Bu soruda kontrol yapılmadıysa önce kontrol et
  // (Seçim yoksa kontrol de yok)
  if (!secimYapildi) {
    cevapKontrolEt();
    return;
  }

  // 3) Kontrol yapılmışsa bir sonraki soruya geç
  showNextQuestion();
}

// =====================
// SORU GETİR + UI ÇİZ
// =====================
function showNextQuestion() {
  // soru bitti mi?
  if (quiz.soruIndex >= quiz.sorular.length) {
    sinaviBitir();
    return;
  }

  const ui = new UI();
  ui.soruGoster(quiz.soruGetir());

  // yeni soru geldi -> seçimleri sıfırla
  secimYapildi = false;
  secilenSecenekIndex = null;

  // OPTION clicklerini bağla (her soru çizilince yeniden)
  bindOptionClicks();

  // index artır (senin mantığın: soru gösterince index artır)
  quiz.soruIndex += 1;

  // sayacı güncelle
  document.querySelector(".kacinciSoru").innerHTML =
    `${quiz.soruIndex}/${quiz.sorular.length}`;
}

function bindOptionClicks() {
  // UI.soruGoster .option elemanlarını oluşturuyor varsayımıyla:
  document.querySelectorAll(".option").forEach(opt => {
    opt.addEventListener("click", optionSelected);
  });
}

// =====================
// SEÇENEK SEÇİMİ (SADECE SEÇ - KONTROL YAPMA)
// =====================
function optionSelected(event) {
  if (secimYapildi) return;

  const optionEl = event.target.closest(".option");
  if (!optionEl) return;

  // önceki seçimi temizle
  const optionList = document.querySelectorAll(".option");
  optionList.forEach(opt => opt.classList.remove("bg-primary", "text-white"));

  // yeni seçimi işaretle
  optionEl.classList.add("bg-primary", "text-white");
  secilenSecenekIndex = Number(optionEl.dataset.index);
}

// =====================
// CEVAP KONTROL (İLERİ'YE BASINCA ÇALIŞIR)
// =====================
function cevapKontrolEt() {
  // seçim yoksa hiçbir şey yapma
  if (secilenSecenekIndex === null || secimYapildi) return;

  secimYapildi = true;

  // DİKKAT: sen index'i soru gösterince artırdığın için -1
  const soru = quiz.sorular[quiz.soruIndex - 1];
  const optionList = document.querySelectorAll(".option");

  optionList.forEach(opt => {
    opt.classList.remove("bg-primary", "text-white");

    const index = Number(opt.dataset.index);

    // Seçilen şık
    if (index === secilenSecenekIndex) {
      if (index === soru.dogruCevapIndex) {
        opt.classList.add("bg-success");
        dogruSayisi += 1;
      } else {
        opt.classList.add("bg-danger");
        // doğru cevabı da göster
        optionList[soru.dogruCevapIndex].classList.add("bg-success");
      }
    }
    // Seçilen yanlışsa doğru şıkkı da boya
    else if (index === soru.dogruCevapIndex && secilenSecenekIndex !== soru.dogruCevapIndex) {
      opt.classList.add("bg-success");
    }
  });
}

function scoreCalculator() {
  return (dogruSayisi * 100) / quiz.sorular.length;
}

// =====================
// SÜRE SAYACI (SENİN KODUN - aynen)
// =====================
function sureBaslat() {
  kalanSure = TOPLAM_SURE;
  sureGuncelle();
  sureInterval = setInterval(function () {
    kalanSure -= 1;

    if (kalanSure <= 0) {
      kalanSure = 0;
      sureDurdur();
      sinaviBitir("Süre doldu!");
      return;
    }

    sureGuncelle();
  }, 1000);
}

function sureDurdur() {
  if (sureInterval) {
    clearInterval(sureInterval);
    sureInterval = null;
  }
}

function sureGuncelle() {
  const sureMetni = sureFormatla(kalanSure);
  const sureDegeriEl = document.querySelector(".sureDegeri");
  if (sureDegeriEl) {
    sureDegeriEl.textContent = sureMetni;

    const sureSayaciEl = document.querySelector(".sureSayaci");
    if (kalanSure <= 30) {
      sureSayaciEl.classList.remove("btn-warning");
      sureSayaciEl.classList.add("btn-danger");
    } else if (kalanSure <= 60) {
      sureSayaciEl.classList.remove("btn-danger");
      sureSayaciEl.classList.add("btn-warning");
    }
  }
}

function sureFormatla(saniye) {
  const dakika = Math.floor(saniye / 60);
  const saniyeKalan = saniye % 60;
  return `${String(dakika).padStart(2, "0")}:${String(saniyeKalan).padStart(2, "0")}`;
}

// =====================
// BİTİR (SENİN KODUN - aynen)
// =====================
function sinaviBitir(ekMesaj = "") {
  sureDurdur();

  const skor = scoreCalculator();
  const sureMetni = sureFormatla(TOPLAM_SURE - kalanSure);
  const mesaj = ekMesaj
    ? `<p class="alert alert-warning"><strong>${ekMesaj}</strong></p>`
    : "";

  document.querySelector(".card-body").innerHTML = `
    <h2>Sınav tamamlandı!</h2>
    ${mesaj}
    <p class="mt-3"><strong>Doğru Sayısı: ${dogruSayisi}/${quiz.sorular.length}</strong></p>
    <p><strong>Skor: %${skor.toFixed(1)}</strong></p>
    <p><strong>Geçen Süre: ${sureMetni}</strong></p>
  `;

  document.querySelector(".btnSoruGetir").disabled = true;
}