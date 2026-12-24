const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// EJS Setup
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static("public"));
// Database Connection
async function main() {
    await mongoose.connect(MONGO_URL);
    console.log("Connected to DB");
}

// Root Route
app.get("/", (req, res) => {
    res.send("Hi! I am root");
});

// INDEX ROUTE - Show All Listings
app.get("/listings", async (req, res) => {
    try {
        const allListings = await Listing.find({});
        res.render("listings/index.ejs", { allListings });
    } catch (err) {
        console.log(err);
        res.status(500).send("Error fetching listings");
    }
});

// NEW ROUTE - Show New Listing Form
app.get("/listings/new", (req, res) => {
    res.render("listings/new.ejs");
});

// CREATE ROUTE - Create New Listing
app.post("/listings", async (req, res) => {
    try {
        const newListing = new Listing(req.body.listing);
        await newListing.save();

        res.redirect("/listings");

    } catch (err) {
        console.log(err);
        res.status(500).send("Error creating listing");
    }
});

// SHOW ROUTE - Show One Specific Listing
app.get("/listings/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const listing = await Listing.findById(id);

        if (!listing) {
            return res.status(404).send("Listing not found");
        }

        res.render("listings/show.ejs", { listing });

    } catch (err) {
        console.log(err);
        res.status(500).send("Error fetching listing");
    }
});

// EDIT ROUTE - Show Edit Form
app.get("/listings/:id/edit", async (req, res) => {
    try {
        const { id } = req.params;

        const listing = await Listing.findById(id);

        if (!listing) {
            return res.status(404).send("Listing not found");
        }

        res.render("listings/edit.ejs", { listing });

    } catch (err) {
        console.log(err);
        res.status(500).send("Error opening edit page");
    }
});

// UPDATE ROUTE - Update Existing Listing
app.put("/listings/:id", async (req, res) => {
    try {
        const { id } = req.params;

        await Listing.findByIdAndUpdate(
            id,
            { ...req.body.listing },
            { runValidators: true }
        );

        res.redirect(`/listings/${id}`);

    } catch (err) {
        console.log(err);
        res.status(500).send("Error updating listing");
    }
});

// DELETE ROUTE - Delete Listing
app.delete("/listings/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const deletedListing = await Listing.findByIdAndDelete(id);

        if (!deletedListing) {
            return res.status(404).send("Listing not found");
        }

        res.redirect("/listings");

    } catch (err) {
        console.log(err);
        res.status(500).send("Error deleting listing");
    }
});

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
