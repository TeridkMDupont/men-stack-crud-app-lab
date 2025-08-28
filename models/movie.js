const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
    title: String,
    duration: Number,
    hatedIt: Boolean,
    likedIt: Boolean,
    lovedIt: Boolean,
});

const Movie = mongoose.model("Movie", movieSchema);
module.exports = Movie;