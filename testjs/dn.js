$('h1').animate({opacity:0.2});
let nut =document.querySelector('.btn');
let khoi=document.querySelector('.khoi');
let nuttop = document.getElementById('scroll-top');
$('.btn').click(function () { 
    //jaddClass
    $('.khoi').addClass('dichuyen');
});
$('.nutdn').click(function (e) { 
    $('.formdn').addClass('active');
    
});
$('.btnok').click(function (e) { 
    $('.formdn').removeClass('active');
});
window.addEventListener('scroll',function(){
    // console.log(window.pageYOffset);
    if(window.pageYOffset>200){
        nuttop.classList.add('hientop');
    }
    else{
        nuttop.classList.remove('hientop');
    }
    if(this.window.pageYOffset> vt.offsetTop-400){
        vt.classList.add('hienra');
    }
    
})