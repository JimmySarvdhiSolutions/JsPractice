//pure fun
function pureAdd(a, b) {
    return a + b;
}

console.log(pureAdd(2, 3));
console.log(pureAdd(2, 3));

//impure fun
let balance = 100;

function withdraw(amount) {
    balance -= amount; // side effect
    return balance;
}

console.log(withdraw(20));
console.log(withdraw(20));