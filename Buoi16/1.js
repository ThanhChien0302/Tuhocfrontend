var nut= document.getElementsByClassName('bieutuong'),
nd=document.getElementsByClassName('noidung');
for (let i = 0; i < nut.length; i++) {
    nut[i].onclick=function () {
        // this.classList.toggle('iconxanh');
        if (this.classList[1]=='iconxanh') {
            this.classList.remove('iconxanh');
            var ndhienthi=this.getAttribute('data-click');
            var hieuung=document.getElementById(ndhienthi);
            hieuung.classList.remove('active');
        }
        else
        {
            //remove tat ca mau xanh cho icon
            for (let k = 0; k < nut.length; k++) {
                nut[k].classList.remove('iconxanh');
            }
            //add icon xanh cho doi tuong duoc click
            this.classList.toggle('iconxanh');
            // xu ly hiện noi dung
            // ban dau ẩn tất cả nội dung cả các đối tượng
            for (let k = 0; k < nd.length; k++) {
                nd[k].classList.remove('active');                
            }
            //hiện nội dung tương ứng của dói tượng được click
            var ndhienthi=this.getAttribute('data-click');
            var hieuung=document.getElementById(ndhienthi);
            hieuung.classList.toggle('active');
        }        
    }
}