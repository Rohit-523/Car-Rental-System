const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");

const Mongo_url = "mongodb://127.0.0.1:27017/db11";

main()
    .then(() => {
        console.log("connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

async function main(){
    await mongoose.connect(Mongo_url);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, "/public")));  //to serve static files

//Home Page
app.get("/", (req, res) => {
    res.render("./listings/home.ejs");
});

//Index Route
app.get("/listings", wrapAsync(async (req, res) => {
    const allListings = await Listing.find({});
    res.render("./listings/index.ejs", {allListings});
}));

//Show booked cars
app.get("/listings/booked", async (req, res) => {
    const allListings = await Listing.find({});
    res.render("./listings/book.ejs", {allListings});
});

//Unbook cars
app.get("/:id/unbook", wrapAsync(async(req, res)=> {
    let {id} = req.params;
    let unbookListing = await Listing.findByIdAndUpdate(id, {status: "available"});
    //console.log(unbookListing);
    res.redirect("/listings");
}));

//New Route
app.get("/listings/new", (req, res)=> {
    res.render("listings/new.ejs");
});

//Create Route
app.post("/listings", wrapAsync(async(req, res) => {
    //let listing = req.body;
    const newListing = new Listing(req.body.listing);
    console.log(newListing);
    await newListing.save();
    res.redirect("/listings");
}));  

/*
app.post("/listings", async(req, res, next) => {
    try{
        const newListing = new Listing(req.body.listing);
        await newListing.save();
        res.redirect("/listings");
    } catch(err){
        next(err);
    }
}); */

// Show Route
app.get("/listings/:id", wrapAsync(async(req, res) =>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs", {listing});
}));

//Edit Route
app.get("/listings/:id/edit", wrapAsync(async (req, res) =>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs", {listing});
}));

//update route
app.put("/listings/:id", wrapAsync(async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndUpdate(id, {...req.body.listing});
    res.redirect(`/listings/${id}`);
}));

//delete Route
app.delete("/listings/:id", wrapAsync(async(req, res)=> {
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listings");
}));

/*
//book
app.get("/listings/:id/book", wrapAsync(async (req, res) =>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/book.ejs", {listing});
}));
*/
//Book
app.patch("/listings/:id", wrapAsync(async(req, res)=> {
    let {id} = req.params;
    let bookListing = await Listing.findByIdAndUpdate(id, {status: "unavailable"});
    console.log(bookListing);
    res.redirect("/listings/booked");
}));


/*
app.get("/testListing", async (req, res) => {
    let sampleListing = new Listing({
        name: "My New Car",
        description: "By the beach",
        price: 1200,
        location: "Calangute, Goa",
        brand: "India"
    });

    await sampleListing.save();
    console.log("sample was saved");
    res.send("successful testing");
}); */
/*
app.all("*", (req, res, next) => {
    next(new ExpressError(502, "Internal Server Error!"));
}); */

app.use((err, req, res, next) => {
    let {statusCode=502, message="Internal Server Error" } = err;
    res.status(statusCode).render("error.ejs", {message});
    //res.status(statusCode).send(message);
});

app.listen(3004, () => {
    console.log("server is istening on port 3004");
});
