import express from "express";
import {
  addFood,
  listFood,
  removeFood,
} from "../controllers/foodController.js";
import multer from "multer";

const foodRouter = express.Router();

// Image Storage Engine
const storage = multer.diskStorage({
  destination: "uploads",
  filename: (req, file, cb) => {
    return cb(
      null,
      `${Date.now()}${file.originalname}`
    );
  },
});
const upload = multer({ storage:storage });
// Add Food 
foodRouter.post("/add",upload.single("image"),addFood);

// Get All Foods
foodRouter.get("/list", listFood);

// Delete Food
foodRouter.post("/remove", removeFood);

export default foodRouter;