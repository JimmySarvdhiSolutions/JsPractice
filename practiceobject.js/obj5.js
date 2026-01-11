function fetchUserData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({ id: 1, name: "jimy", role: "employee" });
        }, 2000);
    });
}

// Using then/catch
fetchUserData()
    .then(data => {
        console.log("Fetched with then:", data);
    })
    .catch(error => {
        console.error(error);
    });

// Using async/await
async function getUser() {
    try {
        const data = await fetchUserData();
        console.log("Fetched with async/await:", data);
    } catch (error) {
        console.error(error);
    }
}

getUser();