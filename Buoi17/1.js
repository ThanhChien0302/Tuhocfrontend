let nut=document.querySelectorAll('.nutchuyen ul li');
slide=document.querySelectorAll('.slide ul li');
for (let i = 0; i < nut.length; i++) {
    nut[i].onclick=function(){
        for (let k = 0; k < nut.length; k++) {
            nut[k].classList.remove('active');
            
        }
        this.classList.add('active');
        // console.log(this.previousElementSibling);
        var nutactive=this;
  var vt=0;
  for (vt = 0; nutactive=nutactive.previousElementSibling; vt++) { }
//   console.log(vt)
     for (let i = 0; i < slide.length; i++) {
        slide[i].classList.remove('active');
        slide[vt].classList.add('active');
     }
    }
}
// autoslide 
autoSlide();
function autoSlide(){
    var hello = setInterval(() =>{ 
        var vtsilde =0;
        var slidehientai = document.querySelector('.slide ul li.active');
        for( var vtsilde =0; slidehientai=slidehientai.previousElementSibling; vtsilde++){}
        console.log(vtsilde);
        if(vtsilde <(slide.length -1)){
            for (let i = 0; i < slide.length; i++) {
                slide[i].classList.remove('active');
                nut[i].classList.remove('active');
            }
            // cho phan tu tiep theo cua slide hien ra
            slide[vtsilde].nextElementSibling.classList.add('active');
            nut[vtsilde].nextElementSibling.classList.add('active');

        }
        else{
            for (let i = 0; i < slide.length; i++) {
                slide[i].classList.remove('active');
                nut[i].classList.remove('active');
            }
            // cho phan tu tiep theo cua slide hien ra
            slide[0].classList.add('active');
            nut[0].classList.add('active');

        }

    },3000)

}