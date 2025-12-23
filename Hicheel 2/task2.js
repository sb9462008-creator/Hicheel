// function calculate(a, b, callback) {
//   // callback ашиглан a + b, a * b, a - b хий
// }


// function calculate(a, b, callback) {
//   return callback(a, b);
// }
// function a(r) {
//   return {
//     b: r.map(n => calculate(n, 2, (a, b) => a * b)),
//     a: r.filter(n => calculate(n, 5, (a, b) => a > b)),
//     c: r.reduce((c, n) => calculate(c, n, (a, b) => a + b), 0)
//   };
// }
// const numbers = [10, 5, 3, 8];
// const result = a(numbers);
// console.log(result);

function calculate(a, b, callback) {
  return callback(a, b);
}
const numbers = [1, 2, 3, 4, 5];
const d = numbers.map(n => calculate(n, 2, (a, b) => a * b));
console.log(d);
const p = numbers.map(n => calculate(n, 5, (a, b) => a + b));
console.log(p);
const m = numbers.map(n => calculate(n, 1, (a, b) => a - b));
console.log(m);