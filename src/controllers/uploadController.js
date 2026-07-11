const cloudinary = require("../config/cloudinary");

const uploadImage = async (file) => {

    return new Promise((resolve, reject) => {

        cloudinary.uploader.upload_stream(

            {
                folder: "MaintainIQ",
            },

            (error, result) => {

                if (error) {

                    reject(error);

                } else {

                    resolve(result.secure_url);

                }

            }

        ).end(file.buffer);

    });

};

module.exports = uploadImage;