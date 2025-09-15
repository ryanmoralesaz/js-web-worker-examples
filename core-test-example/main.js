let workers = [];
let running = false;

document.getElementById('start-workers').addEventListener('click', () => {
    if (running) return;

    running = true;
    // Start with just 4 workers (safer)
    for (let i = 0; i < 4; i++) {
        const worker = new Worker('cpu-intensive.js');
        worker.postMessage('start');
        workers.push(worker);
    }

    document.getElementById('status').innerHTML =
        `Started 4 workers. Check Activity Monitor! Will auto-stop in 10 seconds.`;

    // Auto-stop after 10 seconds for safety
    setTimeout(() => {
        stopWorkers();
    }, 10000);
});

function stopWorkers() {
    workers.forEach(worker => {
        worker.postMessage('stop');
        worker.terminate();
    });
    workers = [];
    running = false;
    document.getElementById('status').innerHTML = 'All workers stopped';
}

document.getElementById('stop-workers').addEventListener('click', stopWorkers);