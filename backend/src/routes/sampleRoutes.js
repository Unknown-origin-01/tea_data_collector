const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");
const sampleController = require("../controllers/sampleController");

router.post(
    "/",
    upload.single("image"),
    sampleController.uploadSample
);

router.get("/", sampleController.getAllSamples);

router.get("/:id", sampleController.getSample);

router.delete("/:id", sampleController.deleteSample);

module.exports = router;