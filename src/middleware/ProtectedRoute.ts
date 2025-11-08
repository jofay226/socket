import  type { Response, Request, NextFunction } from 'express';
import jwt from 'jsonwebtoken';


export const protectedRoute = (req: Request, res: Response, next: NextFunction) => {
    const auth = req.headers.authorization;
    if(!auth){
        res.json({message: "token does not exist on header"})
        return
    } 
    const token = auth.split(" ")[1]


    try{
        const decode = jwt.verify(token, process.env.JWT_SECRET)
        console.log(decode);
        next()
    } catch(e){
        res.status(401).json({message: "token expired or invalid"})
    }
}