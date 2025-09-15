// Background color toggle functionality
const backgroundBtn = document.getElementById('background-btn');
backgroundBtn.addEventListener('click', () => {
    if (document.body.style.backgroundColor === 'blue') {
        document.body.style.backgroundColor = 'green';
    } else {
        document.body.style.backgroundColor = 'blue';
    }
});

// Create web worker
const worker = new Worker('worker.js');

// Listen for messages from worker
worker.onmessage = function(message) {
    console.log(message);
    alert(`The final sum is ${message.data}`);
};

// Send work to worker (this triggers the intensive calculation in the worker)
const sumBtn = document.getElementById('sum-btn');
sumBtn.addEventListener('click', () => {
    worker.postMessage('hello worker');
});