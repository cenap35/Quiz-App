const soruListesi = [
    new Soru("JavaScript nedir?", ["Programlama dili", "Veritabanı", "İşletim sistemi", "Tarayıcı"], 0),
    new Soru("HTML ne için kullanılır?", ["Stil vermek", "Yapılandırmak", "Programlamak", "Veritabanı yönetimi"], 1),
    new Soru("CSS'in açılımı nedir?", ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style System", "Colorful Style Sheets"], 0),
    new Soru("Hangi etiket HTML'de başlık oluşturur?", ["<div>", "<h1>", "<p>", "<span>"], 1)
];

const quiz = new Quiz(soruListesi);

document.querySelector(".card-body").innerHTML = '<div class="alert alert-info">Sınavı İleri Tuşu İle Başlat</div>';
document.querySelector(".kacinciSoru").innerHTML = `${quiz.soruIndex}/${quiz.sorular.length}`

//Tıklama soru getirme
document.querySelector(".btnSoruGetir").addEventListener("click", function() {
    
    if(quiz.sorular.length !== quiz.soruIndex) {
        const ui = new UI();
        ui.soruGoster(quiz.soruGetir());
        
        quiz.soruIndex += 1; 

        document.querySelector(".kacinciSoru").innerHTML = `${quiz.soruIndex}/${quiz.sorular.length}`; /*soru sayısını gösterme */
    }

    else {
        document.querySelector(".card-body").innerHTML = "<h2>Sınav tamamlandı!</h2>";
        document.querySelector(".btnSoruGetir").disabled=true;
    }

   
});



const dogruSayisi = 0;
// cevap kontrolü
function optionSelected(event) {
        const secenekIndex = Number(event.target.getAttribute("data-index"));
        

        const soru = quiz.sorular[quiz.soruIndex - 1]; // ✅ gösterilen soru
        if (secenekIndex === soru.dogruCevapIndex) {
          
          event.target.classList.add("bg-success");
         
          dogruSayisi += 1;
        
         

        } else {
          
          event.target.classList.add("bg-danger");
          

        }

        
      }
     
      function scoreCalculator(dogruSayisi) {
        return dogruSayisi * 100 / quiz.sorular.length;
      }
      
