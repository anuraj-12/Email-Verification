import { Router } from "express";
import * as authController from "../controller/auth-controller.js"
const router = Router();

router.route("/register").post(authController.userRegister);
// router.route("/login").post(authController.userLogin);
router.route("/refresh").post(authController.refresh) 
router.route("/verifyemali").post(authController.verifyEmail);

export const authRouter = router;
