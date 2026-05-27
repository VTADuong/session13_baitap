// Nhập 1 phát thành chuỗi luôn, vì "+" không hỗ trợ split nên ép "+" ở dưới
let input = prompt("Hãy nhập vào dãy số bất kỳ").split('');

// Giải định phần tử đầu tiên là lớn nhất
let inputMax = +input[0];

for (let i = 1; i < input.length; i++){
    if (inputMax < +input[i]){
        inputMax = +input[i];
    }
}
alert(`Số lớn nhất trong dãy vừa nhập là: ${inputMax}`)