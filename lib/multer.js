// storage, limit, fileFilter

const multer = require("multer");
const path = require("path");

const productStorage = multer.diskStorage({
    destination: function (req, file, callback)  {
        callback(null, "upload/product");
    },
    filename: function (req, file, callback)  {
        callback(null, Date.now() + '-' + file.originalname) // with get time and date of upload with orginal file name
    },
});

const avatarStorage = multer.diskStorage({
    destination: function (req, file, callback)  {
        callback(null, "upload/avatar");
    },
    filename: function (req, file, callback)  {
        callback(null, Date.now() + '-' + file.originalname) // with get time and date of upload with orginal file name
    },
});

const limit = {
    fileSize: 5 * 1024 * 1024, // 5 MB
};

const fileFilter = (req, file, callback) => {
    const allowedExtension = [".jpg", ".jpeg", ".png", ".webp", ".svg"]; // allowed extension of uploaded file

    const fileName = file.originalname;

    const extension = path.extname(fileName); //

    if(allowedExtension.includes(extension)){
        callback(null, true);
    } else {
        callback(new Error("Invalid file extension", false));
    }
};


const productUpload = multer({
    storage: productStorage,
    limits: limit,
    fileFilter: fileFilter,
})

const avatarUpload = multer({
    storage: avatarStorage,
    limits: limit,
    fileFilter: fileFilter,
})

module.exports = {
    productUpload,
    avatarUpload,
}