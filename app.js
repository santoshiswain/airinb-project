const express=require("express");
const app=express();
const mongoose=require("mongoose");
const Listing=require("./modeles/listing.js")
const path=require("path");
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}))
let methodOverride = require('method-override')
app.use(methodOverride('_method'))
const ejsmate=require("ejs-mate");
app.engine("ejs",ejsmate);
app.use(express.static(path.join(__dirname,"/public")));
const wrapasync=require("./utills/wrapasync.js");
const ExpressError=require("./utills/Express.js");
const listings=require("./router/listing.js");
const session=require("express-session")
const flash=require("connect-flash");
const passport=require("passport");
const LocalStrategy=require("passport-local")
const User=require("./modeles/user.js");
const user=require("./router/user.js");
const { error } = require("console");



const MONGO_URL='mongodb://127.0.0.1:27017/wanderlust'
main().then(()=>{
    console.log("connected successful");
})
.catch((err)=>{
    console.log("error found");
})
async function main() {
    await mongoose.connect(MONGO_URL)
}

const sessionOptions={
    secret:"mysupersecretcode",
    resave: false,
    saveUninitialized: true,
    cookie:{
        expires:Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
        httpOnly:true,
    }
}




app.get("/",(req,res)=>{
   res.send("hi i am santoshi");
})


app.use(session(sessionOptions))
app.use(flash());
//Because we use route after flash so after flash route remain

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()))
passport.serializeUser(User.serializeUser())
passport.deserializeUser(User.deserializeUser())

app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error")
    res.locals.currUser=req.user;
    next();
})






app.use("/listings",listings)
app.use("/",user);





app.use((req, res, next) => {
    next(new ExpressError(404, "Page not Found!"));
});




app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong" } = err;

    res.status(statusCode).render("error.ejs",{message});
});

app.listen(8080,()=>{
    console.log("server is listenimg to port 8080");
})