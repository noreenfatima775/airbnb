
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    image: {
        default:"https://images.unsplash.com/photo-1699642395599-28a03798f695?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        type: String,
        set: (v) => v === "" ? "https://images.unsplash.com/photo-1699642395599-28a03798f695?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" : v
    },
    price: Number,
    location: String,
    country: String
});

const Listing = mongoose.model("listing", listingSchema);

module.exports = Listing;
