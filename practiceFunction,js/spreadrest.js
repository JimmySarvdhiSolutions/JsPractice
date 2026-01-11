//spread operator
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];

console.log("Spread array:", arr2);

// Objects
const user = { name: "Alice", age: 25 };
const updatedUser = {...user, age: 26 };

console.log("Original:", user);
console.log("Updated:", updatedUser);

//rest operator

function calculateTotal(...amounts) {
    return amounts.reduce((sum, amt) => sum + amt, 0);
}

console.log("Total:", calculateTotal(100, 200, 300));