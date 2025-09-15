onmessage = function(message) {
    console.log(message); // Shows the message from main thread

    // The intensive calculation happens HERE in the worker
    let sum = 0;
    for (let i = 1; i <= 10000000000; i++) { // 10 billion
        sum += i;
    }

    // Send result back to main thread
    postMessage(sum);
};