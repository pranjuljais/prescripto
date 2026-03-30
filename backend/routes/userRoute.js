const express = require("express");
const userRouter = express.Router();
const userController = require("../controllers/userController");
const { authUser } = require("../middleware/authUser");
const upload = require("../middleware/multer");

userRouter.post("/register", userController.registerUser);
userRouter.post("/login", userController.loginUser);
userRouter.get("/get-profile", authUser, userController.getProfile);
userRouter.post("/update-profile", upload.single('image'),authUser, userController.updateProfile);
userRouter.post("/book-appointment", authUser, userController.bookAppointment);
userRouter.post("/cancel-appointment", authUser, userController.cancelAppointment);
userRouter.get("/appointments", authUser, userController.listAppointment);

module.exports = userRouter;
