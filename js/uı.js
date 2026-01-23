function UI() {
  this.body = document.querySelector(".card-body"); // Soru ve cevapların basılacağı alan

}

UI.prototype.soruGoster = function(soru) {
  const cerceve = document.createElement("div"); // Tüm soru bloğunu tutan kapsayıcı
  const soruBaslik = document.createElement("h4"); // Soru başlığı elementi
  const cevaplar = document.createElement("div"); // Şıkların listeleneceği alan
  const harfler = ["a", "b", "c", "d", "e"]; // Şık etiketleri

  soruBaslik.classList.add("question-title"); // Başlık için CSS sınıfı
  soruBaslik.textContent = soru.soruMetni; // Soru metnini yaz

  cevaplar.classList.add("option-list"); // Şıklar için CSS sınıfı
  
  for (let i = 0; i < soru.cevapSecenekleri.length; i += 1) { // Her şık için dön
    const secenekDiv = document.createElement("div"); // Şık kutusu
    secenekDiv.classList.add("option"); // Şık kutusu sınıfı
    secenekDiv.setAttribute("data-index", i); // Şık indexini ayarla
    
    
    const harfSpan = document.createElement("span"); // Şık harfi
    harfSpan.textContent = `${harfler[i]}.`; // a., b., c. gibi harf yaz
    
    secenekDiv.appendChild(harfSpan); // Harfi şık kutusuna ekle
    secenekDiv.appendChild(document.createTextNode(` ${soru.cevapSecenekleri[i]}`)); // Şık metnini ekle
    cevaplar.appendChild(secenekDiv); // Şık kutusunu listeye ekle
    
    secenekDiv.addEventListener("click", optionSelected);
  }

  cerceve.appendChild(soruBaslik); // Başlığı kapsayıcıya ekle
  cerceve.appendChild(cevaplar); // Şık listesini kapsayıcıya ekle
  this.body.innerHTML = ""; // Önceki içeriği temizle
  this.body.appendChild(cerceve); // Yeni soru bloğunu bas
};

