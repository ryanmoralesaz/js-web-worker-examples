let running = false;

onmessage = function(e) {
    if (e.data === 'start') {
        running = true;
        let counter = 0;

        function cpuWork() {
            if (!running) return;

            // Do work in chunks
            for (let i = 0; i < 100000; i++) {
                Math.sqrt(counter + i);
            }
            counter += 100000;

            // Use setTimeout to allow message checking
            setTimeout(cpuWork, 0);
        }

        cpuWork();
    } else if (e.data === 'stop') {
        running = false;
    }
};