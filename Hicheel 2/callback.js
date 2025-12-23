function greet(name, callback) {
    callback(name);
}
greet("batnym", name => {
    console.log("Hello " + name);
});