function mapSample(sample, req = null) {
    const imageUrl = req
        ? `${req.protocol}://${req.get("host")}/${sample.image_path}`
        : null;

    return {
        id: sample.id,
        imagePath: sample.image_path,
        imageUrl,
        teaType: sample.tea_type,
        collector: sample.collector,
        location: sample.location,
        lighting: sample.lighting,
        remarks: sample.remarks,
        device: sample.device,
        createdAt: sample.created_at
    };
}

module.exports = {
    mapSample
};