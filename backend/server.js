const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./config/mongodb");
const cloud = require("./config/cloudinary");
const adminRouter = require("./routes/adminRoute");
const doctorRouter = require("./routes/doctorRoute");
const userRouter = require("./routes/userRoute");

//app config
const app = express();
const PORT = process.env.PORT || 4000;
db();
cloud();
//middleware
app.use(express.json());
app.use(cors());

//api endpoint
app.use('/api/admin', adminRouter)
app.use('/api/doctor', doctorRouter)
app.use('/api/user', userRouter)
app.get("/", (req, res) => {
  res.send({ message: "api is working", status: "success" });
});

app.listen(PORT, () => {
  console.log("server is running on Port-4000");
});
