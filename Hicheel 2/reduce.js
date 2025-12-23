const ravjaa = [1000, 2000, 3000, 4000, 5000];
const n = ravjaa.reduce(function (a, b) {
    return a + b;
}, 1);

console.log(n);
