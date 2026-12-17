
const mongoose = require("mongoose");
const data = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(MONGO_URL);
    console.log("Connected to DB");
}

const initDB = async () => {
    await Listing.deleteMany({});
    console.log("Old data deleted");

    await Listing.insertMany(data.data);
    console.log("Data was initialized");
};

async function start() {
    try {
        await main();
        await initDB();
    } catch (err) {
        console.log("ERROR:", err);
    } finally {
        await mongoose.connection.close();
    }
}

start();
