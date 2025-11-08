import { generateToken } from './../utils/generateToken.ts';
import bcrypt from "bcryptjs";
import  type { Request, Response } from "express";
import z from 'zod';
import prisma from "../utils/prismaConfig.ts";



const registerSchema = z.object({
    fullname: z.string().min(2),
    email: z.email('invalid email'),
    password: z.string().min(5)
})
const loginSchema = z.object({
    email: z.email('invalid email'),
    password: z.string().min(5)
})

export const register = async (req: Request, res: Response) => {
    const result = registerSchema.safeParse(req.body)

    if(!result.success){
        return res.status(400).json({message: "invalid input"})
    }
    const inputs = result.data;
 

    try{

    const user = await prisma.user.findUnique({
        where: {email: inputs.email}
    })

    if(user){
        return res.status(409).json({message: "email already in use"})
    }
            
    const hashedPassword = await bcrypt.hash(inputs.password, 10)
    const result = await prisma.user.create({
        data: {
            fullname: inputs.fullname,
            email: inputs.email,
            passwordHash: hashedPassword
        }
    })


        res.send({message: "registred successfully", data: result})
    } catch(e){
        res.status(500).json({message:"internal server error"})
    }
}


export const login = async (req:Request, res:Response) => {

    const result = loginSchema.safeParse(req.body)

    if(!result.success){
        return res.status(400).json({message: "invalid input"})
    }
    const inputs = result.data;
    
    const user = await prisma.user.findUnique({
        where: {email: inputs.email}
    })

    if(!user){
        res.status(401).json({message: "wrong email or not registered yet"})
        return
    }


    const isPasswordValid = await bcrypt.compare(inputs.password, user.passwordHash)

    if(!isPasswordValid){
        res.status(401).json({message: "wrong password"})
    }


    const token = generateToken(user.id)

    res.json({message: "success", token })

}



export const updateProfile = async (req: Request, res: Response) => {
    console.log('update profile');
    
    res.json({message: "profile has been updated"})
}























