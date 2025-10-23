var tongquat = document.getElementsByClassName('nut');
var khoi = document.getElementsByClassName('khoi');

for (let i = 0; i < tongquat.length; i++) {  
    tongquat[i].onclick = function() {
        // Loại bỏ lớp 'dichuyen' khỏi tất cả các phần tử 'khoi'
        for (let k = 0; k < khoi.length; k++) {
            khoi[k].classList.remove('dichuyen');
        }
        
        // Thêm lớp 'dichuyen' vào phần tử được chỉ định bởi 'data-abc'
        var hieuung = this.getAttribute('data-abc');
        var a1 = document.getElementById(hieuung);
        if (a1) {
            a1.classList.add('dichuyen');
        }
    };
}
