const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");

// Storage configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {

        const now = new Date();

        const year = now.getFullYear().toString();
        const month = String(now.getMonth() + 1).padStart(2, "0");

        const uploadPath = path.join(
            "uploads",
            year,
            month
        );

        fs.mkdirSync(uploadPath, { recursive: true });

        cb(null, uploadPath);
    },

    filename: (req, file, cb) => {

        const extension = path.extname(file.originalname);

        cb(null, `${uuidv4()}${extension}`);
    }
});

// Allow only images
const fileFilter = (req, file, cb) => {

    const allowed = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (allowed.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only image files are allowed"));
    }
};

const upload = multer({

    storage,

    fileFilter,

    limits: {
        fileSize: 20 * 1024 * 1024 // 20 MB
    }

});

module.exports = upload;