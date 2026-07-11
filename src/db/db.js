const mongoose = require('mongoose');


const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URY);

        console.log("Connecting to MongoDB started completely");
        
    } catch (error) {
        console.log("Connecting Error Occored",error);
        
    }
}

module.exports = connectDB