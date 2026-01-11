//shallow copy vs deep copy

console.log("\n=== SHALLOW vs DEEP COPY ===");

const original = {
    title: "Book",
    details: {
        pages: 100
    }
};

// Shallow copy
const shallowCopy = {...original };
shallowCopy.details.pages = 200;

console.log("Original after shallow copy change:", original.details.pages);
// it Changed bt  same nested reference

// Deep copy (JSON method)
const deepCopy = JSON.parse(JSON.stringify(original));
deepCopy.details.pages = 300;

console.log("Original after deep copy change:", original.details.pages);
//  Not changed