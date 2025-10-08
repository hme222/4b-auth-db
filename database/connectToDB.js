const mongoose= require("mongoose");
const dotenv= require("dotenv")

dotenv.config();

const connectToMongoDB= async () => {
    try {
       await mongoose.connect(process.env.MONGODB_URI) 
    } catch (error) {
        console.log("DB Connection failed")
    }
}

module.exports= connectToMongoDB