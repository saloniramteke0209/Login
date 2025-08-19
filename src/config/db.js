import mongoose from "mongoose";

const URI = "mongodb+srv://saloniramteke2007:saloni%40%4007@cluster0.wbv7b8j.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

export const Connectmongoose = async () => {
    try {
        await mongoose.connect(URI)
        console.log("Connect successfully");
    }
    catch (error) {
        console.log(error);
    }
}