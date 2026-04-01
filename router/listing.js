const express=require("express");
const router=express.Router({mergeParams:true});
const wrapasync=require("../utills/wrapasync.js");
const ExpressError=require("../utills/Express.js");
const {listingSchema}=require("../schema.js");
const Listing=require("../modeles/listing.js")

const validateListing=(req,res,next)=>{
    let {error}=listingSchema.validate(req.body);
    console.log(error)
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400,errMsg);
    }else{
        next();
    }
}


//index route
router.get("/",
    wrapasync(async (req,res)=>{
   const allListing= await Listing.find({})
   res.render("listing/index.ejs",{allListing})
}))
//new route
router.get("/new",(req,res)=>{
    if(!req.isAuthenticated()){
        req.flash("error","you must be logged in to create listing!")
        return res.redirect("/login")
    }
    res.render("listing/new.ejs")
})
//show route
router.get("/:id",
    wrapasync(async (req,res)=>{
    let {id}=req.params;
    const list=await Listing.findById(id);
    if(!list){
        req.flash("error","Listing you requested for does not exist");
        res.redirect("/listings");
    }
    res.render("listing/show.ejs",{list})
}))
//cerate route
router.post("/",
    validateListing,
    wrapasync( async (req,res)=>{
    let newlisting=new Listing(req.body.listing);
    await newlisting.save();
    req.flash("success","New Listing created");
    res.redirect("/listings");
}))
//edit route
router.get("/:id/edit",
    wrapasync(async (req,res)=>{
    let {id}=req.params;
    let list=await Listing.findById(id)
 if(!list){
        req.flash("error","Listing you requested for does not exist");
        res.redirect("/listings");
    }
  res.render("listing/edit.ejs",{list});  
}))
//patch
router.patch("/:id", 
    validateListing,
    wrapasync(async (req,res,next)=>{
       let {id}=req.params;
   await Listing.findByIdAndUpdate(id,{...req.body.listing})
   res.redirect(`/listings/${id}`) 
   
}))
//delete Listing
router.delete("/:id",
     wrapasync(async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
}))


module.exports=router