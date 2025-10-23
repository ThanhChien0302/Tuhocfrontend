$('h1').animate({opacity:0.1}); //S bat doi tuong thẻ id class...
let nut =document.querySelector('.btn');
let khoi =document.querySelector('.khoi');
// nut.onclick=function(){
//     khoi.classList.add('dichuyen');
// }
// jclick

$('.btn').click(function () { 
    //jaddClass
    $('.khoi').addClass('dichuyen');
    
});
$('.nutdn').click(function () { 
    $('.formdn').addClass('active');
    
});
$('.btnok').click(function () { 
    $('.formdn').removeClass('active');
});
$(window).scroll(function () {
    if($(this).scrollTop>250)
    $('nuttop').addClass('actice');
else{
    $('nuttop').removeClass('actice');
}
});
