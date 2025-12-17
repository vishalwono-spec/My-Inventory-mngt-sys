import mongoose from "mongoose"

const connectDB = async () => {
 try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("connection create successfully");
console.log("monogDB connected successfully");
} catch (error) {
 console.error("connection failed",error.message);
 process.exit(1);
}
};

export default connectDB;