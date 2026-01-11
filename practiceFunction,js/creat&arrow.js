//fun creation

function add(a, b) {
    return a + b;
}

console.log("Add:", add(2, 3));

const multiply = function(a, b) {
    return a * b;
};

console.log("Multiply:", multiply(2, 3));

//arrow fun

const subtract = (a, b) => a - b;
console.log("Subtract:", subtract(5, 2));

const square = n => n * n;
console.log("Square:", square(4));

const greet = () => "Hello World";
console.log(greet());