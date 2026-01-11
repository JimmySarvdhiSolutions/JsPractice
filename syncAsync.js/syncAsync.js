//synchroneous
console.log("1. Sync start");

function syncTask() {
    console.log("2. Sync task running");
}

syncTask();
console.log("3. Sync end");

//asynchroneous

console.log("Async start");

setTimeout(() => {
    console.log(" Async task (setTimeout)");
}, 2000);

console.log("Async end");