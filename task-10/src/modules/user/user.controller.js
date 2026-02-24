import { Router } from "express";
import { profile } from "./user.service.js";

const router=Router()

router.get("/" , async (req,res,next)=>{
    try {
        
        const result  = await profile(req.headers.authorization)
        return res.status(200).json({message:"Profile" , result :result})
    } catch (error) {
        return res.status(404).json({message:"none  Profile" , error : error.message})
        
    }
})
export default router