console.log("\n=== PROMISES ===");

function fetchDataPromise() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = true;

            if (success) {
                resolve("Data received via Promise");
            } else {
                reject("Promise failed");
            }
        }, 1500);
    });
}

fetchDataPromise()
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.error(error);
    });