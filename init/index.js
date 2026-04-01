const mongoose=require("mongoose");
const initData=require("./data.js");
const Listing=require("../modeles/listing.js");
const MONGO_URL='mongodb://127.0.0.1:27017/wanderlust';
  
main()
.then(()=>{
    console.log("connected to DB");
})
.catch(()=>{
    console.log("Error found");
})

async function main(){
   await mongoose.connect(MONGO_URL);
}
const initDB= async ()=>{
    await Listing.deleteMany({});
   initData.data=initData.data.map((obj)=>({...obj,owner:"69c9292380858b3af953dd40"}))
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
}

initDB();

