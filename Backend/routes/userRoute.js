import express from "express";
import { isAuth } from "../middlewares/isAuth.js";
import { myProfile } from "../controllers/userController.js";

const router = express.Router();

router.get("/me",isAuth,myProfile);

export default router;