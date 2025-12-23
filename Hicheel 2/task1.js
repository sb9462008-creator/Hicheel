const task = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];


    // +5
const n = task.map(function(a){
    return a + 5;
})
console.log(n);


    // 5-60
const m = task.filter(function(b){
    return 60 > b && b > 5;
});
console.log(m);


    // dundaj
const r = task.reduce(function(c, d){
    return c + d / 10;
}, 0);
console.log(r);