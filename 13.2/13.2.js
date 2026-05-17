const bingo = [ 4, 11, 12, 15, 19, 20];

let input = +prompt("Nhập vào số bất kỳ")

if (bingo.includes(input)){
    alert("BINGO !!!")
} else {
    alert("GOOD LUCK >.<!")
}