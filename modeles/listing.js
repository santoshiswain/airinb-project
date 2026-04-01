const mongoose=require("mongoose")
const Schema=mongoose.Schema;

const listingSchema= new Schema({
    title:
    {type:String,
    required:true,
    },
    description:String,
    image:{
        filename:String,
        url:{
            type:String,
        default:"https://plus.unsplash.com/premium_photo-1711434824963-ca894373272e?q=80&w=2030&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    }},
    price:{
        type:Number,
        default:0
    },
    location:String,
    country:String,
    reviews:[
        {
            type:Schema.Types.ObjectId,
            ref:"Review"
        }
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"user",
    }

})

const Listing =mongoose.model("Listing",listingSchema);
module.exports=Listing;