// let menu = document.querySelector('.menu');
// window.addEventListener('scroll',function(){
//     if(window.pageYOffset>200)
//         menu.classList.add('doimenu');
//     else{
//         menu.classList.remove('doimenu');
//     }
// })
$(window).scroll(function () {
    if($(window).scrollTop()>100)
    $('.menu').addClass('doimenu');
else{
    $('.menu').removeClass('doimenu');
}
});