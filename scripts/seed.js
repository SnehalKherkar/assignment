
import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import Property from "../models/Property.js";
import dotenv from "dotenv"

dotenv.config({path:".env.local"});


const MONGO_URL = process.env.MONGO_URL || process.env.MONGO_URI;
if (!MONGO_URL) {
  console.error("Please set MONGO_URL in environment (e.g. .env.local)");
  process.exit(1);
}

async function seed() {
  try {
    await mongoose.connect(MONGO_URL, { dbName: process.env.MONGO_DB || "realestate" });
    console.log("Connected to MongoDB for seeding");

    const file = path.join(process.cwd(), "data", "properties.json");
    const raw = fs.readFileSync(file, "utf8");
    const list = JSON.parse(raw);

    await Property.deleteMany({});
    const inserted = await Property.insertMany(list);
    console.log(`Inserted ${inserted.length} properties`);
    process.exit(0);
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
}

seed();
