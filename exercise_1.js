/* Bài 1:
Viết chương trình in ra dãy số từ 1 đến 50. Trong đó, nếu chữ số kết thúc là 3  thì in "Three", nếu kết thúc là 5 thì in ra "Five".
*/
function printNumber(n = 50) {
    let numbers = [];
    for (let i = 1; i <= n; i++) {
        if (i%10 == 3) {
            numbers.push("Three");
        } else if (i%10 == 5) {
            numbers.push("Five");
        } else {
            numbers.push(i);
        }
    }
    return numbers;
}


let result = printNumber();
console.log(result)









