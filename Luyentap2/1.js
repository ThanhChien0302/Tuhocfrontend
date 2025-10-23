let menu = document.getElementById('menu-bar');
let navbar = document.querySelector('nav');
let nuttop = document.getElementById('scroll-top');
let vt = document.querySelector('.speciality')
console.log(vt.offsetTop); // lấy vị trí của đối tượng so với top
menu.onclick=function(){
    this.classList.toggle('fa-times');
    navbar.classList.toggle('active');
}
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
