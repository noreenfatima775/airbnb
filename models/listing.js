
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    image: {
        filename: {
            type: String,
            default: "listingimage"
        },
        url: {
            type: String,
            default: "https://images.unsplash.com/photo-1699642395599-28a03798f695"
        }
    },
    price: Number,
    location: String,
    country: String
});

const Listing = mongoose.model("listing", listingSchema);

module.exports = Listing;
