const mongoose = require('mongoose');
require('dotenv').config();

// connect to the database
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to the database');
    } catch (error) {
        console.error("Connection failed", error.message);
        process.exit(1);
    }
};  

module.exports = connectDB;