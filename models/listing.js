const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title : {
        type: String,
        required: true
    },
    description: String,
    image: {
        type: String,
        default: "https://t3.ftcdn.net/jpg/09/25/78/30/360_F_925783069_EpgYyz8Cz9JALObDB7ht6lQpSJpZIgDY.jpg",
        set: (v) => v === "" ? "https://t3.ftcdn.net/jpg/09/25/78/30/360_F_925783069_EpgYyz8Cz9JALObDB7ht6lQpSJpZIgDY.jpg" : v,
    },
    price: Number,
    location: String,
    brand: String, 
    status: {
        type: String,
        default: "available"
    },
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;