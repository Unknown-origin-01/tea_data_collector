import QualityMetric from "./QualityMetric";

import { getBrightnessStatus } from "../../utils/qualityAssessment";

export default function QualityPanel({ analysis }) {

    if (!analysis) {

        return (

            <div className="info-panel">

                <h3>Image Quality</h3>

                <p>No image captured.</p>

            </div>

        );

    }

    const brightness = getBrightnessStatus(analysis.brightness);

    return (

        <div className="info-panel">

            <h3>Image Quality</h3>

            <QualityMetric
                title="Resolution"
                status={analysis.resolution}
                color="#1976d2"
            />

            <QualityMetric
                title="File Size"
                status={`${analysis.fileSize} MB`}
                color="#1976d2"
            />

            <QualityMetric
                title="Brightness"
                status={brightness.text}
                value={analysis.brightness}
                color={brightness.color}
            />

            <QualityMetric
                title="Average RGB"
                status={`R:${analysis.averageRGB.r}
G:${analysis.averageRGB.g}
B:${analysis.averageRGB.b}`}
                color="#555"
            />

        </div>

    );

}