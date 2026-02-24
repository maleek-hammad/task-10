import { Router } from 'express'
import {  login, signup } from './auth.service.js';
const router = Router(); 
router.post("/signup", async (req, res, next) => {
    try {
        const result = await signup(req.body)
        return res.status(201).json({ message: "Done signup", result })
        
    } catch (error) {
        throw new Error("signup failed")
    }
})
router.post("/login", async (req, res, next) => {
    try {
        const token = await login(req.body)
        return res.status(201).json({ message: "Done login", token })
        
    } catch (error) {
        throw new Error("login failed")
    }
})



export default router