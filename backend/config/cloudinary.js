const cloud = require("cloudinary").v2;

const connectCloud = async () => {
  cloud.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_SECRET_KEY,
  });
};

module.exports = connectCloud;