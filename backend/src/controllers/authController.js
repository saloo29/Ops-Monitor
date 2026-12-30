import dotenv from "dotenv";
dotenv.config();

import prisma from "../lib/prisma.js";
import bcrypt from "bcrypt";
import { loginSchema, signUpSchema } from "../validations/userSchema.js";
import { z } from "zod"
import jwt from "jsonwebtoken"

export const signUpUser = async (req, res) => {
  try{
    const validatedData = signUpSchema.parse(req.body);

    const existingUser = await prisma.User.findUnique({
      where: {email: validatedData.email}
    });
    
    if (existingUser) {
      return res.status(409).json({
        message: "User already exists."
      });
    }

    const hashedPassword = await bcrypt.hash(validatedData.password, 10);

    const user = await prisma.User.create({
      data: { 
        email: validatedData.email, 
        username: validatedData.username, 
        password: hashedPassword, 
        role: 'RESPONDER',
        updatedAt: new Date()
      }
    });

    res.status(201).json({
      message: "User created successfully!", 
      user : { userId: user.userId, email: user.email, username: user.username, role: user.role}
    });
  } catch (error) {
     if (error instanceof z.ZodError) {
      return res.status(400).json({
        message: "Validation failed",
        error: error.issues.map(err => err.message)
      });
    }
     console.error("Signup failed:", error);

    return res.status(500).json({
      message: "Internal server error"
    });
  };
};


export const loginUser = async (req, res) => {
  try{
    const { username, password } = loginSchema.parse(req.body);
    const existingUser = await prisma.User.findUnique({
      where: {username: username}
    });

    if(!existingUser){
      return res.status(401).json({
        message: "Invalid username or password"
      });
    }
    const matchedPassword = await bcrypt.compare(password, existingUser.password);

    if(matchedPassword ){
      const accessToken = jwt.sign({
        userId: existingUser.userId,
        role: existingUser.role
      }, process.env.JWT_SECRET,
      { expiresIn :  '1d'}
    )
      
      return res.status(200).json({
        message: "Login successful",
        accessToken: accessToken,
        data: {
          userId : existingUser.userId,
          username: existingUser.username,
        }
      });
    } else{
      return res.status(401).json({
        message: "Invalid username or password"
      });
    }
  } catch(error){
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        message: "Validation failed",
        error: error.issues.map(issue => issue.message)
      });
    }

    console.error("Login failed:", error);
    
    return res.status(500).json({
      message: "Internal server error"
    });
  }
}
