const sampleModel = require("../models/sampleModel");

function createSample(data) {
    return sampleModel.createSample(data);
}

function getAllSamples() {
    return sampleModel.getAllSamples();
}

function getSampleById(id) {
    return sampleModel.getSampleById(id);
}

function deleteSample(id) {
    return sampleModel.deleteSample(id);
}

module.exports = {
    createSample,
    getAllSamples,
    getSampleById,
    deleteSample
};