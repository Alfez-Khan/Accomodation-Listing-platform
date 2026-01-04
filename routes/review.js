const express= require("express");
const router= express.Router({mergeParams:true});
const wrapAsync= require("../utils/wrapAsync.js");
const ExpressError= require("../utils/ExpressError.js");
const Review= require("../models/review.js");
const Listing=require("../models/listing.js");
const {isLoggedIn,isOwner,validateReview,isAuthor}=require("../middlewares.js");

const reviewController= require("../controllers/reviews.js");

// Reviews
// Post Review Route
router.post("/", isLoggedIn,validateReview, wrapAsync(reviewController.createReview));

//redirect to show.ejs from login
router.get("/",(req,res)=>{
    res.redirect(`/listings/${req.params.id}`);
})

// Delete Review Route
router.delete("/:reviewId",isLoggedIn,isAuthor, wrapAsync(reviewController.destroyReview));

module.exports = router;
