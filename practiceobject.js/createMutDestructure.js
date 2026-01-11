//object creation
const user = {
    id: 1,
    name: "Alice",
    age: 25
};

console.log("Original user:", user);

// Mutation (direct change)
user.age = 26;
user.city = "Delhi";

console.log("Mutated user:", user);

//object destructuring
const { name, age } = user;
console.log("Name:", name);
console.log("Age:", age);

// Array destructuring
const colors = ["red", "green", "blue"];
const [firstColor, secondColor] = colors;

console.log("First color:", firstColor);
console.log("Second color:", secondColor);