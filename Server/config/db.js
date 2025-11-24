const mongoose = require("mongoose");

const connectToMongodb = async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to mongodb Sucessfully!")
    }
    catch(err){
        console.log("Failer to connect mongodb Databse")
        console.log("Error",err)
        process.exit(1)
    }
}

module.exports = {connectToMongodb}