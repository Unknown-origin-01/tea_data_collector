const sampleService = require("../services/sampleService");
const { mapSample } = require("../utils/sampleMapper");


function uploadSample(req, res) {

    try {

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message: "Image is required"

            });

        }

        const sample = {

            imagePath: req.file.path,

            teaType: req.body.teaType || "",

            collector: req.body.collector || "",

            location: req.body.location || "",

            lighting: req.body.lighting || "",

            remarks: req.body.remarks || "",

            device: req.body.device || ""

        };

        const id = sampleService.createSample(sample);

        const created = sampleService.getSampleById(id);

        return res.status(201).json({

            success: true,

            data: mapSample(created, req)

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

}

function getAllSamples(req, res) {
    try {
        const samples = sampleService.getAllSamples();

        return res.json({
            success: true,
            count: samples.length,
            data: samples.map(sample => mapSample(sample, req))
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

function getSample(req, res) {
    try {
        const sample = sampleService.getSampleById(req.params.id);

        if (!sample) {
            return res.status(404).json({
                success: false,
                message: "Sample not found"
            });
        }

        return res.json({
            success: true,
            data: mapSample(sample, req)
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

function deleteSample(req, res) {
    try {
        const result = sampleService.deleteSample(req.params.id);

        return res.json({
            success: true,
            deleted: result.changes
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

module.exports = {
    uploadSample,
    getAllSamples,
    getSample,
    deleteSample
};