import {user}from "../models/userModel.js";
export const register = async (req, res) => {{
    try{
        const {firstName, lastName, email, password} = req.body;
        if(!firstName || !lastName || !email || !password){
            res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }
        const user = await user.findOne({email});
        if(user){
            res.status(400).json({
                success: false,
                message: "User already exists"
            })
        }
        const newUser = await user.create(
            {
                firstName,
                lastName,
                email,
                password
            }
        )
        await newUser.save()
        return res.status(201).json({
            success: true,
            message : "User register successfully",
            user: newUser
        })
            
    }
    catch(error){
        res.status(500).json({
            success : false,
            message: error.message
        })
    }
}