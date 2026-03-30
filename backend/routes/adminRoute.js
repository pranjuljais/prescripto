const express = require("express");
const adminController = require("../controllers/adminController");
const upload = require("../middleware/multer");
const { authAdmin } = require("../middleware/authAmin");
const doctorController = require("../controllers/doctorController");

const adminRouter = express.Router();

adminRouter.post(
  "/add-doctor",
  authAdmin,
  upload.single("image"),
  adminController.addDoctor,
);
adminRouter.post("/login", adminController.adminLogin);
adminRouter.post("/all-doctors", authAdmin, adminController.allDoctors);
adminRouter.post(
  "/cancel-appointment",
  authAdmin,
  adminController.appointmentCancel,
);
adminRouter.get("/appointments", authAdmin, adminController.appointmentsAdmin);
adminRouter.get("/dashboard", authAdmin, adminController.adminDashboard);
adminRouter.post(
  "/change-availablity",
  authAdmin,
  doctorController.changeAvailability,
);

module.exports = adminRouter;
