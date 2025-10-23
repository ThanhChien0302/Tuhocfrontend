var menu = document.querySelector('.menu');
let hienthi =document.querySelector('.nuttop')
window.addEventListener('scroll',function(){
    // console.log(window.pageYOffset);
    if(window.pageYOffset>150){
        menu.classList.add('abc');
        hienthi.classList.add('hienthi');
    }
    else{
        menu.classList.remove('abc');
        hienthi.classList.remove('hienthi');
    }
})