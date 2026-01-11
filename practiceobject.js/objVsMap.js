//object vs map
const obj = {};
obj["name"] = "Bob";
obj[1] = "Number key";

console.log("Object:", obj);

// Map
const map = new Map();
map.set("name", "Bob");
map.set(1, "Number key");

console.log("Map get name:", map.get("name"));
console.log("Map size:", map.size);

// Iteration
for (let [key, value] of map) {
    console.log("Map entry:", key, value);
}

const numbers = new Set();

numbers.add(1);
numbers.add(2);
numbers.add(2); // ignored
numbers.add(3);

console.log("Set values:", numbers);

// Convert Set to Array
const uniqueArray = [...numbers];
console.log("Unique array:", uniqueArray);