import express from "express";
import { loginUser, registerUser } from "../controllers/userController.js";

const userRouter = express.Router();

// Register User
userRouter.post("/register", registerUser);

// Login User
userRouter.post("/login", loginUser);

export default userRouter;