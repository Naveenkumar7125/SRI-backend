const cloudinary = require('../config/cloudinaryConfig');
const streamifier = require('streamifier');

function uploadBufferToCloudinary(buffer, folder = 'criminals') {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    streamifier.createReadStream(buffer).pipe(uploadStream);
  });
}

module.exports = { uploadBufferToCloudinary };



// const cloudinary = require("cloudinary").v2;
// const dotenv = require("dotenv");

// dotenv.config(); // IMPORTANT — loads .env

// // Full config
// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
//   secure: true
// });

// // Debug (Remove later)
// console.log("Cloudinary Loaded:", {
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY ? "OK" : "MISSING",
//   api_secret: process.env.CLOUDINARY_API_SECRET ? "OK" : "MISSING",
// });

// module.exports = cloudinary;
