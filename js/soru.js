function Soru(soruMetni, cevapSecenekleri, dogruCevapIndex) {
    this.soruMetni = soruMetni;
    this.cevapSecenekleri = cevapSecenekleri;
    this.dogruCevapIndex = dogruCevapIndex;
}
Soru.prototype.dogruCevabiGetir = function() {
    return this.cevapSecenekleri[this.dogruCevapIndex];
}
