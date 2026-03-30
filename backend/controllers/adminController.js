const validator = require("validator");
const bcrypt = require("bcrypt");
const { v2: cloudinary } = require("cloudinary");
const doctorModel = require("../models/doctorModel");
const jwt = require('jsonwebtoken')
const appointmentModel = require("../models/appointmentModel");
const userModel = require("../models/userModel")
// API for adding doctors

const addDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      speciality,
      degree,
      experience,
      about,
      fees,
      address,
    } = req.body;
    const image = req.file;

    //Check for all data to add doctor
    if (
      !name ||
      !email ||
      !password 
      
     
    ) {
      return res.json({
        success: false,
        message: "Missing Data",
      });
    }
    const existingDoctor = await doctorModel.findOne({ email });
    if (existingDoctor) {
      return res.json({ success: false, message: "Doctor already exists" });
    }

    if (!validator.isEmail(email))
      return res.json({
        success: false,
        message: "Please enter a valid email",
      });
    if (password.length < 8)
      return res.json({
        success: false,
        message: "Please enter a strong password",
      });

    // hashing password
    const hashPassword = await bcrypt.hash(password, 10);

    // upload image to cloudinary
    const imageUpload = await cloudinary.uploader.upload(image.path, {
      resource_type: "image",
    });
    const imageUrl = imageUpload.secure_url;

    //Save data in DB

    //Method -1

    await doctorModel.create({
      name,
      email,
      image: imageUrl,
      password: hashPassword,
      speciality,
      degree,
      experience,
      about,
      fees,
      address: typeof address === "string" ? JSON.parse(address) : address,
      date: Date.now(),
    });

    //Method-2
    //       const doctorData = {
    //           name,
    //           email,
    //           image: imageUrl,
    //           password: hashPassword,
    //           speciality,
    //           degree,
    //           experience,
    //           about,
    //           fees,
    //           address:JSON.parse(address),
    // date:Date.now()
    //       }

    // await new doctorModel(doctorData).save();

    res.json({
      success: true,
      message: "Doctor added",
    });
  } catch (error) {
      console.log("error here" , error);
      res.json({
        success: false,
        message: error.message,
      });
  }
};



//API for admin login

const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (
          email === process.env.ADMIN_EMAIL &&
          password === process.env.ADMIN_PASSWORD
        ) {
          const token = jwt.sign(
            { email: process.env.ADMIN_EMAIL },
            process.env.JWT_SECRET,
            { expiresIn: "1d" },
          );
          res.json({ success: true, token });
        } else {
          res.json({
            success: false,
            message: "InValid credentials",
          });
        }





    } catch (error) {
        console.log(error);
        res.json({
          success: false,
          message: error.message,
        });
        
    }
}


// API to get all doctor list

const allDoctors = async (req, res) => {
  try {
    const doctors = await doctorModel.find({}).select('-password')
    res.json({success:true,doctors})
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
        
  }
}

// API to get all appointments list
const appointmentsAdmin = async (req, res) => {
  try {
    const appointments = await appointmentModel.find({});
    res.json({
      success: true,
      appointments,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// API for appointment cancellation
const appointmentCancel = async (req, res) => {
  try {
    const { appointmentId } = req.body;

    const appointmentData = await appointmentModel.findById(appointmentId);

    await appointmentModel.findByIdAndUpdate(appointmentId, {
      cancelled: true,
    });

    const { slotDate, slotTime, docId } = appointmentData;

    const doctorData = await doctorModel.findById(docId);

    let slots_booked = doctorData.slots_booked;

    slots_booked[slotDate] = slots_booked[slotDate].filter(
      (e) => e !== slotTime
    );

    await doctorModel.findByIdAndUpdate(docId, { slots_booked });

    res.json({
      success: true,
      message: "Appointment Cancelled",
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// API to get dashboard data for admin panel
const adminDashboard = async (req, res) => {
  try {
    const doctors = await doctorModel.find({});
    const users = await userModel.find({});
    const appointments = await appointmentModel.find({});

    const dashData = {
      doctors: doctors.length,
      appointments: appointments.length,
      patients: users.length,
      latestAppointments: appointments.reverse().slice(0, 5),
    };
    res.json({
      success: true,
      dashData,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

module.exports  = { addDoctor, adminLogin,allDoctors,appointmentsAdmin,adminDashboard,appointmentCancel };
