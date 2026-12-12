

import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import env from "dotenv";
import cors from "cors";

env.config();

const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());


mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("DB Connected");
  })
  .catch((err) => {
    console.log("DB Error:", err.message);
  });



// mongoose.connect(process.env.MONGODB_URI).then(() => {
//     console.log("DB Connected");
//   }).catch((err) => {
//     console.log("DB Error:", err.message);
//   });


//   Create a Schema
// const adminSchema = mongoose.Schema({
//   username: {
//     required: true,
//     type: String,
//     unique: true,
//   },
//   email: {
//     required: true,
//     type: String,
//     unique: true,
//   },
//   password: {
//     required: true,
//     type: String,
//   },
// });

// const admin = mongoose.model("admin", adminSchema);


const categorySchema = mongoose.Schema({
  categoryname: {

    type: String,
    required: true,
  },
  img: {

    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
});

const Category = mongoose.model("Category", categorySchema);

// app.get("/add-cart",async(req,res)=>{
//    await  Category.create({
//     categoryname:"Laptop",
//     img:"https://m.media-amazon.com/images/I/510uTHyDqGL.jpg",
//     description:"Mobile,Laptop"
//   })

//   res.json({
//     msg:"Category Created"
//   })

// });
//==========================================
//Category:

//==========================================



// const demo = {
//   username: "Dhara",
//   email: "bambhaniya1411@gmail.com",
//   password: "1234",
// };
// app.get("/create-admin", async (req, res) => {
//   const hashPassword = await bcrypt.hash(demo.password, 10);
//   await admin.create({
//     ...demo,
//     password: hashPassword,
//   });
//   res.json({
//     msg: "Admin Created",
//   });
// });



// app.listen(process.env.PORT, () => {
//   console.log("Server Running");
// });



app.get("/all-cart",async(req,res)=>{
     const categories = await Category.find();
     res.status(200).json({
      msg : "All Categories",
      categories
     });
});



app.listen(3000, () => {
  console.log("Server Running");
});