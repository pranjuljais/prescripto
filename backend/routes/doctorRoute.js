const express = require("express")
const doctorRouter = express.Router();
const doctorController = require('../controllers/doctorController');
const { authDoctor } = require("../middleware/authdoctor");
const upload = require("../middleware/multer");



doctorRouter.get('/list', doctorController.doctorList)
doctorRouter.get('/appointments',authDoctor, doctorController.appointmentsDoctor)
doctorRouter.get("/dashboard", authDoctor, doctorController.doctorDashboard);
doctorRouter.get("/profile", authDoctor, doctorController.doctorProfile);
doctorRouter.post('/login', doctorController.loginDoctor)
doctorRouter.post("/complete-appointment",authDoctor, doctorController.appointmentComplete);
doctorRouter.post("/cancel-appointment",authDoctor, doctorController.appointmentCancel);
doctorRouter.post("/update-profile",authDoctor,upload.single("image"), doctorController.updateDoctorProfile);


module.exports = doctorRouter
