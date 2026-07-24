const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
    customerName: {
        type: String,
        required: true
    },

    dishName: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    rating: {
        type: Number,
        required: true
    },

    review: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("Feedback", feedbackSchema);