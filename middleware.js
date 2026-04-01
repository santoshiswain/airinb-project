module.exports.isLoggedIn=(req,res,next)=>{
      console.log(req);
    if(!req.isAuthenticated()){
       
        req.flash("error","you must be logged in to create listing!")
        return res.redirect("/login")
    }
    next();
}

// module.exports.saveRedirectUrl = (req, res, next) => {
//     console.log("Session URL:", req.session.redirectUrl); // 👈 debug
//     if (req.session.redirectUrl) {
//         res.locals.redirectUrl = req.session.redirectUrl;
//         delete req.session.redirectUrl;
//     }
//     next();
// };