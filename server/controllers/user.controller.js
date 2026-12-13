import express from "express";
import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
  const { name, email, password, phone } = req.body;
  try {
    if (!name || !email || !password || !phone) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }
    const newUser = await User.findOne({
      $or: [{ email }, { phone }],
    });
    if (newUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
    });
    res.status(201).json({ message: "User registered successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

// export const loginUser = async (req, res) => {
//   const { email, password } = req.body;
//   try {
//     if (!email || !password) {
//       return res.status(400).json({
//         message: "Email and password are required",
//       });
//     }

//     const user = await User.findOne({ email })
//     if (!user) {
//       return res.status(401).json({ message: "Invalid email or password" });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(401).json({ message: "Invalid email or password" });
//     }

//     if (!process.env.JWT_SECRET) {
//       throw new Error("JWT_SECRET is not configured");
//     }

//     const token = jwt.sign(
//       { id: user._id, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
//     );

//     const userResponse = {
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       phone: user.phone,
//       role: user.role,
//       isVerified: user.isVerified,
//     };

//     res.status(200).json({
//       message: "Login successful",
//       token,
//       user: userResponse,
//     });
//   } catch (error) {
//     console.error("Error logging in user:", error.message);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };

export const loginUser=async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user=await User.findOne({email});
        if(!user) return res.status(404).json({message:"User not found"});
        const validPassword=await bcrypt.compare(password,user.password);
        if(!validPassword) return res.status(401).json({message:"Invalid password"});
        const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"1h"});
        res.status(200).json({message:"Login successful",token,user});

    }catch(error){
        res.status(500).json({message:"Internal server error",error:error.message,success:false});
    }
}




export const updatebyID=async(req,res)=>{
    let id=req.params.id;
    try{
        const user=await User.findByIdAndUpdate(id,req.body,{new:true});
        if(!user){
            return res.status(404).json({message:"User not found"});
        }
        res.status(200).json({message:"User updated successfully",user});
    } catch (error) {
        console.error("Error updating user:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }

}


export const getAllUsers=async(req,res)=>{
    try{
        const users=await User.find().sort({createdAt:-1});
        res.status(200).json({message:"Users fetched successfully",users});

    }catch(error){
        res.status(500).json({message:"Internal server error",error:error.message});
    }
}

export const deletebyId=async(req,res)=>{
    try{
        const id=req.params.id;
        const user=await User.findByIdAndDelete(id);
        if(!user){
            return res.status(404).json({message:"User not found"});
        }
        res.status(200).json({message:"User deleted successfully",user});

    }catch(error){
        res.status(500).json({message:"Internal server error",error:error.message});
    }
}