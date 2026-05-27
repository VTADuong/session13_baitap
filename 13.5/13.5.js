// Bài toán yêu cầu khai báo mảng số nguyên 10 đến 20 phần tử ngẫu nhiên, thực hiện:

// Tính tổng các số lẻ và hiển thị ra màn hình bằng alert()
// Tính tổng các số chẵn và hiển thị ra màn hình alert()

let arr = [];

// .floor làm tròn số xuống, nhân 11 để có được số ngẫu nhiên từ 1->10, cộng 10 để ra dãy 10->20 số.
let length = Math.floor(Math.random() * 11) + 10;

for (let i = 0; i < length; i++){
    let randomNum =  Math.floor(Math.random() * 100) + 1;
    arr.push(randomNum);
}

console.log("Mảng ngẫu nhiên được tạo là", arr);

let tongChan = 0;
let tongLe = 0;

for (let i = 0; i < arr.length; i++){
    if(arr[i] % 2 === 0){
        tongChan = tongChan + arr[i];
    } else{
        tongLe = tongLe + arr[i];
    }
}
console.log("Tổng số chẵn là", tongChan)
console.log("Tổng số lẻ là", tongLe);