
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");

// MongoDB Connection URL
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// EJS Setup
app.set("view engine", "ejs");

// Root Route
app.get("/", (req, res) => {
    res.send("Hi! I am root");
});

// Index Route - Show All Listings
app.get("/listings", async (req, res) => {
    try {
        const allListings = await Listing.find({});
        res.render("listings/index.ejs", { allListings });
    } catch (err) {
        console.log(err);
        res.status(500).send("Something went wrong while fetching listings");
    }
});

app.get("/listings/:id", async (req, res) => {
    try {
        let { id } = req.params;

        const listing = await Listing.findById(id);

        if (!listing) {
            return res.status(404).send("Listing not found");
        }

        res.render("listings/show.ejs", { listing });

    } catch (err) {
        console.log(err);
        res.status(500).send("Something went wrong");
    }
});


// Test Listing Route (For Testing Only)
/*
app.get("/testListing", async (req, res) => {
    try {
        let sampleListing = new Listing({
            title: "My New Villa",
            description: "A beautiful villa near the beach",
            image: {
                filename: "villa",
                url: "https://images.unsplash.com/photo-"
            },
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
*/

// Database Connection
async function main() {
    await mongoose.connect(MONGO_URL);
    console.log("Connected to DB");
}

// Start Server
main()
    .then(() => {
        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });
    })
    .catch(err => {
        console.log("Database connection failed:", err);
    });
