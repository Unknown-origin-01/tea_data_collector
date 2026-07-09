const db = require("../database/database");

function createSample(sample) {
    const stmt = db.prepare(`
        INSERT INTO tea_samples (
            image_path,
            tea_type,
            collector,
            location,
            lighting,
            remarks,
            device
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
        sample.imagePath,
        sample.teaType,
        sample.collector,
        sample.location,
        sample.lighting,
        sample.remarks,
        sample.device
    );

    return result.lastInsertRowid;
}

function getAllSamples() {
    return db.prepare(`
        SELECT *
        FROM tea_samples
        ORDER BY created_at DESC
    `).all();
}

function getSampleById(id) {
    return db.prepare(`
        SELECT *
        FROM tea_samples
        WHERE id = ?
    `).get(id);
}

function deleteSample(id) {
    return db.prepare(`
        DELETE FROM tea_samples
        WHERE id = ?
    `).run(id);
}

module.exports = {
    createSample,
    getAllSamples,
    getSampleById,
    deleteSample
};