const express = require("express");
const mongoose = require("mongoose")
const methodOverride = require("method-override");
const morgan = require("morgan");
const dotenv = require("dotenv");



dotenv.config();
const app = express();

mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
    console.log(`Connected to MongDB ${mongoose.connection.name}`)
});

const Movie = require("./models/movie.js")
//---------Packaging--------------

//---------Middleware-------------
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(morgan("dev"));

//---------Middleware-------------

//-------Routes-------------------
//--------Landing Page-------------
app.get("/", (req, res) => {
    res.render("index.ejs")
});
//------------Display all Movies in Collection-----
app.get("/movies", async (req, res) => {
    const allMovies = await Movie.find();
    res.render("movies/index.ejs", {movies: allMovies})
});
//----------Log a Movie to the Collection
app.get("/movies/new", (req, res) => {
    res.render("movies/new.ejs")
});
//------Find Movie by Id----------------------
app.get("/movies/:movieId", async (req, res) => {
    const foundMovie = await Movie.findById(req.params.movieId)
    res.render("movies/show.ejs", {movie: foundMovie});
});
//---------Show Route---------------------
app.post("/movies", async (req, res) => {
    // if(req.body.hatedIt === "on") {
    //     req.body.hatedIt = true;
    // } else if (req.body.likedIt === "on") {
    //     req.body.likedIt = true;
    // } else if (req.body.lovedIt === "on") {
    //     req.body.lovedIt = true;
    // } else {
    //     req.body.hatedIt = false;
    //     req.body.likedIt = false;
    //     req.body.lovedIt = false;
    // }

    // For each checkbox, if it's present it's "on" => true; if absent => false
    ["hatedIt", "likedIt", "lovedIt"].forEach(field => {
        req.body[field] = req.body[field] === "on";
    });


    await Movie.create(req.body)
    console.log(req.body)
    res.redirect("/movies");
});

app.get("/movies/:movieId/edit", async (req, res) => {
    const foundMovie = await Movie.findById(req.params.movieId)
    console.log(foundMovie);
    res.render("movies/edit.ejs", {
        movie: foundMovie,
    });
});

app.put("/movies/:movieId", async (req, res) => {
    //   if(req.body.hatedIt === "on") {
    //     req.body.hatedIt = true;
    // } else if (req.body.likedIt === "on") {
    //     req.body.likedIt = true;
    // } else if (req.body.lovedIt === "on") {
    //     req.body.lovedIt = true;
    // } else {
    //     req.body.hatedIt = false;
    //     req.body.likedIt = false;
    //     req.body.lovedIt = false;
    // }

    ["hatedIt", "likedIt", "lovedIt"].forEach(field => {
        req.body[field] = req.body[field] === "on";
    });

    await Movie.findByIdAndUpdate(req.params.movieId, req.body)
    res.redirect(`/movies/${req.params.movieId}`)
});

//---------Delete a Movie from the Collection----------
app.delete("/movies/:movieId", async (req, res) => {
    await Movie.findByIdAndDelete(req.params.movieId);
    res.redirect("/movies");
});


//------Port Set Up----------------
app.listen(3000, () =>{
    console.log("Listenig on port 3000!")
});