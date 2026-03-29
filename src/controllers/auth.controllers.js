import userModel from "../model/user.moder.js"
import crypto from "crypto"
import jwt from "jsonwebtoken"
import config from "../config/dotend.config.js"

export default async function register(req,res){
    const {username, email, password} = req.body

    try {
        if(!username || !password || !email){
            res.staus(400).json({Message: "All fields required", success: false})
        }

        const isAlreadyRegistered = await userModel.findOne({email})

        if(isAlreadyRegistered){
            res.json(400).json({message: "User already exist", success: false})
        }

        const hashedPassword = crypto.createHash("sha256").update(password).digest("hex");
        const user = await userModel.create({
            username,
            email,
            password: hashedPassword
        })

        const token = jwt.sign({
            id: user._id
        },config.JWT_SECRET,{
            expiresIn: "1d"
        }
    )

    res.status(201).json({message: "User register successfully", user: {
        username: user.username,
        email: user.email},token

    })


    } catch (error) {
        res.status(500).json({message: "Internal server error", success: false})
    }

}