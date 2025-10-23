// mã javascript
document.write("abc");
// function chao(){
//     alert('duc duy');
// }
console.log('a');
// khai bao bien
var n=1;
let m='1';
if(n===m)
    console.log('bang nhau');
else
    console.log('khong bang');
// phép toán trong js

console.log(n+'abc');
console.log(n+12);
// viết hàm và gọi hàm trong js
function ham1(){
    console.log('test goi ham');
}
//toán tử 3 ngôi là cách viết ngắn gọn của if else
// if(a>b)
//     c=a;
// else
//     c=b;

//toán tử 3 chấm (...)
var dt1={ten:"áo thun", gia:50}
var dt2=dt1;
console.log(dt2);
dt2.gia=70;
console.log(dt1);
// khai báo mang 
var mang =['ổi', 'xoài' ,'táo','cam']
console.log(mang);
// truy xuat phan tu mang  theo chi muc
console.log(mang[1]);
// thêm vào cuối mang 
mang.push('quyt')
console.log(mang);
// thêm vào đầu mảng
mang.unshift('qua BOM')
console.log(mang);
// xóa phần tử cuối mảng
mang.pop()
console.log(mang);
// xóa phần tử đầu mảng
mang.shift()
console.log(mang);
//tìm kiếm 
var  a= mang.indexOf('ổi');
console.log(a);   //nếu k có sẽ ra -1

