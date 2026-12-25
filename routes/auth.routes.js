const {Router}= require("express");
const {
    registerController,
    loginController,
    verifyUserController,
    resendCodeController,
    forgetPasswordController,
    resetPassword, 
    updatePasswordController, 
    refreshTokenController,
    deleteUserController
}= require("../controller/auth.controller");


const isAuthenticated = require("../middleware/isAuthenticated");

const authRouter= Router();


authRouter.post("/register", registerController);
authRouter.post("/login", loginController);
authRouter.get("/verify", verifyUserController);
authRouter.get("/resendtoken", resendCodeController);
authRouter.get("/forget-Password", forgetPasswordController);
authRouter.get("/reset-Password", resetPassword);
authRouter.patch("/update-Password/",isAuthenticated, updatePasswordController);
authRouter.post("/refresh-token", refreshTokenController)
authRouter.post("/delete", isAuthenticated, deleteUserController)

module.exports= authRouter;