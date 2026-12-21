import JWT from "jsonwebtoken";
import userModel from "../models/authModel.js"

export const requireSignIn = async (req, res, next) => {
    try {
  const token = req.headers.authorization.split(" ")[1];
    const decode = JWT.verify(token, process.env.JWT_SECRET)
    req.z = decode
    next()
    
   } catch (error) {
        console.log(error)
        res.status(401).send({
            success: false,
            message:"unauthorization access"
        })
   }
}

export const isAdmin = async (req, res, next) => {
    try {
        const user = await userModel.findById(req.z._id)
        if (user.role !== 1) {
           return res.status(401).send({
                success: false,
                message:"unauthorization "
            })
        }
        else {
            next()
        }

    } catch (error) {
        console.log(error)
    }
}
