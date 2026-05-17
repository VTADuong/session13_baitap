// let menu = [
//     "cơm sườn",
//     "cơm chả",
//     "cơm bì",
//     "cơm ốp la",
//     "cơm thêm",
// ]

const numbers = [];

for (let i = 0; i < 10; i++) {
  numbers.push(Math.floor(Math.random() * 100));
}

console.log(numbers);

/* Hàm Math.floor() có nhiệm vụ làm tròn xuống số nguyên gần nhất (bỏ đi phần thập phân).*/

/* Math.random(): Hàm này sinh ra một số thập phân ngẫu nhiên lớn hơn hoặc bằng 0 và nhỏ hơn 1 (Ví dụ: 0.1234, 0.5678, 0.9999).*/