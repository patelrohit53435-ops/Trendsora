import express from "express"
import {updateUserController, deleteUsersController, getAllUserController, loginController, registerController, testController } from "../controllers/authController.js"
import { isAdmin, requireSignIn } from "../middleware/authMiddleware.js"

const router = express.Router()

router.post("/register", registerController)
router.post("/login", loginController)
router.get("/test",requireSignIn,isAdmin, testController)
router.get("/users",requireSignIn,isAdmin, getAllUserController)
router.delete("/users/:id", requireSignIn, isAdmin, deleteUsersController)
router.put("/users/:id", requireSignIn, isAdmin, updateUserController)

export default router
