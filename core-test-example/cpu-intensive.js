const { Worker, isMainThread, parentPort } = require('worker_threads');
const os = require('os');

if (isMainThread) {
    console.log('🚀 Starting CPU intensive test...');
    console.log('📊 Open Activity Monitor to see CPU usage!');
    console.log('⏹️  Press Ctrl+C to stop\n');

    // Show system info
    const numCores = os.cpus().length;
    console.log(`💻 System has ${numCores} cores`);
    console.log(`🔥 Creating ${numCores} workers to max out CPU\n`);

    // Create workers
    const workers = [];
    for (let i = 0; i < numCores; i++) {
        try {
            const worker = new Worker(__filename);
            workers.push(worker);
            console.log(`✅ Worker ${i + 1} started`);
        } catch (error) {
            console.error(`❌ Failed to create worker ${i + 1}:`, error.message);
        }
    }

    console.log(`\n🔥 All workers running! Check Activity Monitor for "node" process`);
    console.log('⚡ Should see ~800% CPU usage on your 8-core Mac');

    // Keep main thread alive and show periodic updates
    let seconds = 0;
    const interval = setInterval(() => {
        seconds++;
        console.log(`⏰ Running for ${seconds} seconds... (Ctrl+C to stop)`);
    }, 1000);

    // Graceful shutdown
    process.on('SIGINT', () => {
        console.log('\n🛑 Stopping workers...');
        workers.forEach(worker => worker.terminate());
        clearInterval(interval);
        console.log('✅ All workers stopped');
        process.exit(0);
    });

} else {
    // Worker thread - CPU intensive work
    console.log('🔥 Worker thread started - beginning CPU intensive work');

    let counter = 0;
    while (true) {
        // CPU intensive math operations
        Math.sqrt(counter);
        Math.sin(counter);
        Math.cos(counter);
        Math.random();
        counter++;

        // No breaks - keep CPU busy!
    }
}