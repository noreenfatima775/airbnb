
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(MONGO_URL);
    console.log("Connected to DB");
}

app.get("/", (req, res) => {
    res.send("Hi! I am root");
});

app.get("/testListing", async (req, res) => {
    try {
        let sampleListing = new Listing({
            title: "My New Villa",
            description: "A beautiful villa near the beach",
            image: "https://images.unsplash.com/photo-",
            price: 1200,
            location: "Lahore",
            country: "Pakistan"
        });

        await sampleListing.save();

        console.log("Sample was saved");
        res.send("Successfully tested");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error saving listing");
    }
});

main()
    .then(() => {
        console.log("Connected to DB");
        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });
    })
    .catch(err => {
        console.log("Database connection failed:", err);
    });
