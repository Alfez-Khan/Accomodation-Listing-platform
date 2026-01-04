const Listing= require('./models/listing.js');
const Review= require("./models/review.js");
const ExpressError= require("./utils/ExpressError.js");
const {listingSchema,reviewSchema} = require("./schema.js");

// To check if user is logged in
module.exports.isLoggedIn=(req,res,next)=>{
    if(!req.isAuthenticated()){
        req.session.redirectUrl=req.originalUrl;
        req.flash("error","you must login first");
        return res.redirect("/login");
    }
    next();
};

// to save redirect page post login into locals varianle
module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
};

// to check if the user is owner of listing
module.exports.isOwner=async (req,res,next)=>{
    let {id}=req.params;
    let listing= await Listing.findById(id);

    if(!listing.owner._id.equals(req.user._id)){
        req.flash("error","Only owner is allowed to modify listing");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

//to validate the data follow constraints of listing schema
module.exports.validateListing= (req,res,next)=>{
    let {error}=listingSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400,errMsg);
    }else{
        next();
    }
};

//to validate the data follow constraints of review schema
module.exports.validateReview= (req,res,next)=>{
    let {error}=reviewSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400,errMsg);
    }else{
        next();
    }
};

// To check if the user is author of review
module.exports.isAuthor=async (req,res,next)=>{
    let {id,reviewId}=req.params;
    let review= await Review.findById(reviewId);

    if(!review.author._id.equals(req.user._id)){
        req.flash("error","Only author can edit review");
        return res.redirect(`/listings/${id}`);
    }
    next();
}