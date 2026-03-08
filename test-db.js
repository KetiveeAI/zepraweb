require('dotenv').config();
const { initializeDB } = require('./app/lib/db');

async function run() {
  try {
    console.log("Starting DB Init...");
    await initializeDB();
    console.log("Success!");
  } catch (err) {
    console.error("Crash:", err);
  }
}

run();
