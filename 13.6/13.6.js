// Bài toán khai báo mảng số nguyên có sẵn các phần tử từ 10 đến 20 phần tử, thực hiện nhập vào một số nguyên để kiểm tra (k), thực hiện đếm số lần xuất hiện của k trong mảng. và hiển thị ra màn hình


let arr = [23, 34, 435, 4, 6, 7, 34, 12, 8, 90, 98, 76, 40, 57, 76];

let count = 0;

let k = +prompt("Hãy nhập vào một số nguyên để kiểm tra")

for(let i = 0; i <= arr.length; i++){
    if (String(arr[i]).includes(String(k))){
        count++;
    }
} 
console.log(arr);
alert(`Số lần xuất hiện của ${k} là ${count} lần `)