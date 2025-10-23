var icons = document.querySelectorAll('.bieutuong,  .bieutuong2');
var nd = document.querySelector('.noidung');
var bt = document.getElementsByClassName('.bieutuong');
var icon1 =document.querySelector('.bieutuong1');
var nd1 = document.querySelector('.noidung1');
var bt = document.getElementsByClassName('.bieutuong1');



icons.forEach(icon => {
    icon.onclick = function() {
        nd.classList.toggle('active');
        this.classList.toggle('xanh');
    };
});
icon1.onclick =function(){
    nd1.classList.toggle('active');
    this.classList.toggle('xanh');
}

var popup = document.querySelector('.popup');
popup.onclick = function() {
    popup.classList.add('anpopup');
};
