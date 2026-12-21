import authModel from "../models/authModel.js"
import { comparePassword, hashPassword } from "../utils/authHelper.js"
import bcrypt from "bcrypt"
import JWT from "jsonwebtoken"

//register controller
export const registerController = async (req, res) => {
    
    try {
        const { name, email, password, address, phone } = req.body
        if (!name|| !email || !password|| !address ||!phone)
            return res.send({
                success: false,
                message: "all fields are required"
            })
        
    
            const existinguser = await authModel.findOne({ email })
            
            if (existinguser) {
                return res.status(401).send({
                    success: false,
                    message:"email are already register"
                })
        }
        
    const hasshedPassword =await hashPassword(password)
            
        
        const user = await authModel({
            name,email,password:hasshedPassword,address,phone
        }).save()

        res.status(201).send({
            success: true,
            message: "user successfully register",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                address: user.address,
                phone: user.phone,
                role: user.role
            }
        })
        
    } catch (error) {
        console.log(error)
        res.status(401).send({
            success: false,
            message:"error in registraion"
        })
    }
}

//login controller
export const loginController = async (req, res) => {
    
    try {
        const { email, password } = req.body
        if (!email || !password)
            return res.send({
                success: false,
                message: "all fields are required"
            })
        
        const user = await authModel.findOne({ email })
        if (!user) {
            return res.status(401).send({
                success: false,
                message: "email are not registered"
            })
        }

        const match = await comparePassword(password, user.password)
        
        if (!match) {
            return res.status(401).send({
                success: false,
                message: "Incorrect password"
            })
        }

        const token = JWT.sign({ _id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: ("7d") })
    

        res.status(201).send({
            success: true,
            message: "login successfully",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                address: user.address,
                phone: user.phone,
                role: user.role
            },
            token
        })
        
    } catch (error) {
        console.log(error)
        res.status(401).send({
            success: false,
            message: "error in "
        })
    }
};

//test controller
export const testController = async (req, res) => {
    res.send({
        message: "protected route"
    })
};

//getalluser controller
export const getAllUserController = async (req, res) => {
    try {
        console.log("Get all users called");
        const users = await authModel.find({}).select("-password").sort({ createdAt: -1 })
        return res.send({
            success: true,
            users
        })
    } catch (error) {
        console.log("error")
        res.status(501).send({
            success: false,
            message: "error in allusercontroller"
        })
    }
};

//deleteuser controller
export const deleteUsersController = async (req, res) => {
        try {
            const user = await authModel.findByIdAndDelete(req.params.id);
    
            if (!user) {
                return res.status(404).send({
                    success: false,
                    message: "User not found"
                });
            }
    
            res.status(200).send({
                success: true,
                message: "User deleted successfully"
            });
    
        } catch (error) {
            console.log(error);
            res.status(500).send({
                success: false,
                message: "Error while deleting user"
            });
        }
};

//updateUser controller
export const updateUserController = async (req, res) => {
    try {
        const { name, email, phone, role } = req.body
        const user = await authModel.findByIdAndUpdate(
            req.params.id,
            { name, email, phone, role },
            { new: true, runValidators: true }
        ).select("-password")

        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            })
        }

        res.status(200).send({
            success: true,
            message: "user update successfully",
            user
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message:"error while updateing user"
        })
    }
}

