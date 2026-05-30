
const express = require("express");

const app = express();

const leakedRequests = [];

app.get("/", (req, res) => {
  const memory = process.memoryUsage();

  res.json({
    pid: process.pid,
    heapUsedMB: Math.round(memory.heapUsed / 1024 / 1024),
    rssMB: Math.round(memory.rss / 1024 / 1024),
    leakedItems: leakedRequests.length
  });
});


app.get("/clear-leak", (req, res) => {
  leakedRequests.length = 0;

  if (global.gc) {
    global.gc();
  }

  const memory = process.memoryUsage();

  res.json({
    message: "Leak cleared",
    heapUsedMB: Math.round(memory.heapUsed / 1024 / 1024),
    rssMB: Math.round(memory.rss / 1024 / 1024),
    leakedItems: leakedRequests.length
  });
});

app.get("/leak", (req, res) => {
  leakedRequests.push({
    time: Date.now(),
    data: new Array(100000).fill("I am leaking memory")
  });

  const memory = process.memoryUsage();

  res.json({
    message: "Memory leaked",
    pid: process.pid,
    heapUsedMB: Math.round(memory.heapUsed / 1024 / 1024),
    leakedItems: leakedRequests.length
  });
});


app.listen(3000, () => {
  console.log(`Single process running. PID: ${process.pid}`);
});