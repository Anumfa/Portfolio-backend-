const mongoose = require('mongoose');

// Avoid strictQuery deprecation warning in Mongoose 7+
mongoose.set('strictQuery', false);

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/anum_portfolio');
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return conn;
    } catch (error) {
        console.warn(`MongoDB Connection Warning: ${error.message}. Running in fallback / in-memory data mode.`);
        return null;
    }
};

module.exports = connectDB;
