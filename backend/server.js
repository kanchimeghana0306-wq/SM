const express=require("express");
const mongoose=require("mongoose");
const User=require("./src/models/user");
const app=express();
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Created Successfull");
});

app.post("/user",async(req,res)=>{
    const data=req.body;
    const user=await User.create(data);
    res.json(user);
});
app.put("/user",(req,res)=>{
    res.send("updated successfully");
});
app.delete("/user",(req,res)=>{
    res.send("deleted successfully");
});
app.listen(5000,()=> {
    mongoose.connect("mongodb://localhost:27017/Meghu")
    .then(console.log("MongoDB Connected")).catch(err=>console.log(err));
    console.log("Server started at 5000");

});