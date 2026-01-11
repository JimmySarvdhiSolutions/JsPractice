// Function hoisting
sayHello();

function sayHello() {
    console.log("Hello from hoisted function");
}

// Variable hoisting
console.log(x); // undefined
var x = 10;
let y = 20;