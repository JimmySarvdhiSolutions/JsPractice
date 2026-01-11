//callbacks
function processOrder(orderId, callback) {
    console.log("Processing order:", orderId);

    // Simulating delay
    callback();
}

processOrder(101, function() {
    console.log("Order completed!");
});

//HOF
function discountCalculator(discount) {
    return function(price) {
        return price - price * discount;
    };
}

const tenPercentOff = discountCalculator(0.10);
console.log("Discounted price:", tenPercentOff(100));