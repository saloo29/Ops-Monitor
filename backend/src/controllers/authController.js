import dotenv from "dotenv";
dotenv.config();

import prisma from "../lib/prisma.js";
import bcrypt from "bcrypt";
import { signUpSchema } from "../validations/userSchema.js";
import { z } from "zod"
import jwt from "jsonwebtoken"

export const signUpUser = async (req, res) => {
  try{
    const validatedData = signUpSchema.parse(req.body);

    const existingUser = await prisma.User.findUnique({
      where: {email: validatedData.email}
    });

    if(existingUser) {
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
    if(error instanceof z.ZodError) {
      return res.status(400).json({
        message: "Validation failed",
        error: error.issues.map(err => err.message)
      });
    }
    return res.status(500).json({
      error: error.message
    });
  };
};


export const loginUser = async (req, res) => {
  console.log("LOGIN CONTROLLER HIT");

  try{
    const{username, password} = req.body;
    const existingUser = await prisma.User.findUnique({
      where: {username: username}
    });

    console.log("User found:", !!existingUser);

    if (existingUser) {
      console.log(
        "Is bcrypt hash:",
        existingUser.password.startsWith("$2")
      );
    }

    if(!existingUser){
      return res.status(401).json({
        message: "Invalid username or password"
      });
    }
    const matchedPassword = await bcrypt.compare(password, existingUser.password);

    console.log("Username received:", JSON.stringify(username));
    console.log("Password received type:", typeof password);
    console.log("Password length:", password?.length);
    console.log("Stored hash:", existingUser.password.substring(0, 7));
    console.log("Password matched:", matchedPassword);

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
    return res.status(400).json({
      message: error.message
    });
  }
}