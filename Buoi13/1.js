var td=document.getElementsByTagName('h1');
console.log(td);
console.log(td[2].innerHTML);
td[2].innerHTML="duc duy";

var nut=document.getElementsByTagName('h4');
for(let i = 0; i < nut.length; i++)
    nut[i].innerHTML='<div class="btn btn-info">nut</div>';

// bắt đối tượng id
var td2=document.getElementById('td2');
// console.log(td2);

// bắt đối tượng class
var nd =document.getElementsByClassName(".card-text")
console.log(nd);
// lấy phần tử đầu tiên trong 1 tập hợp (có thể là tag, class)
var td1=document.querySelector('h1');
console.log(td1.innerHTML);

var nd1=document.querySelector('.card-text');
console.log(nd1.innerHTML);

// lấy tất cả đối tượng (có thể tag, class)

// var ndung=document.querySelectorAll('.card-title');
var ndung=document.querySelectorAll('h4');
console.log(ndung);

//Hàm xử lý giao diện
var khoi=document.querySelector('.khoi');
khoi.classList.add('tron');
khoi.classList.remove('khoi');
var btn=document.querySelectorAll('.nut');
btn[1].classList.remove('btn-warning');
btn[1].classList.add('btn-danger');
btn[2].classList.toggle('btn-secondary'); //toggle có thì xóa k có thì thêm
btn[2].classList.toggle('btn-info');
btn[1].classList.add('kt');

//hàm xử lý sự kiện click
btn[2].onclick =function(){
alert('Phan Thanh Chiến');
}
btn[1].onclick=function(){
    btn[2].classList.toggle('quaphai');
}
