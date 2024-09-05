function logUsage(){const start = process.cpuUsage();console.log(start, process.hrtime()); setInterval(()=> console.log(process.cpuUsage(start), process.hrtime()), 60000)}

logUsage()

// 248885314904291
// 248945317749458

// 945317749458 - 885314904291 = 60002845167
// 60002845167 * 1e-9 = 60.002845167


// 1043653 + 64923 = 1108576
// 1306467 + 88237 = 1394704
// 1394704 - 1108576 = 286128

// 286128 / (60.002845167 * 1000000)