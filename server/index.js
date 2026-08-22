import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import postRoutes from './routes/posts.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: "30mb", extended: true }));
app.use(bodyParser.urlencoded({ limit: "30mb", extended: true }));

app.use('/posts' , postRoutes);
//mongodb+srv://quachthu390_db_user:quachthu390_db@cluster0.pikgksh.mongodb.net/memories_project
const Port = process.env.PORT || 5000;
//connect to MongoDB
async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log(" connected to MOngoDB win");
        //
        app.listen(Port, () => {
            console.log(`server is running on port: http://localhost:${Port}`);
        });
    } catch (error) {
        console.error(" loi khi ket noi den MongoDB:", error);
    }
}

connectDB();
