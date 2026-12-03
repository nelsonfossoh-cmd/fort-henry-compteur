require("dotenv").config();
const mongoose = require("mongoose");
const fs = require("fs");
const Visit = require("./models/Visit");

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  const data = JSON.parse(fs.readFileSync("./data/sample-visits.json", "utf8"));
  await Visit.deleteMany({});
  await Visit.insertMany(data);
  console.log(`${data.length} visites importées`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err.message);
  process.exit(1);
});